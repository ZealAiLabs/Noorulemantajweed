import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const edgePaths = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const edgeExe = edgePaths.find((p) => fs.existsSync(p));
if (!edgeExe) {
  console.error('Microsoft Edge not found.');
  process.exit(1);
}

const distDir = path.resolve(process.cwd(), 'dist');
const outDir = path.resolve(process.cwd(), 'screenshots');
fs.mkdirSync(outDir, { recursive: true });

function startStaticServer() {
  return new Promise((resolve) => {
    const failedPaths = [];
    const server = http.createServer((req, res) => {
      const reqUrl = (req.url || '/').split('?')[0];
      let relPath = reqUrl;

      // Serve under GitHub Pages subpath /Noorulemantajweed/ as well as /
      if (relPath === '/Noorulemantajweed') {
        res.writeHead(301, { Location: '/Noorulemantajweed/' });
        res.end();
        return;
      }
      if (relPath.startsWith('/Noorulemantajweed/')) {
        relPath = relPath.slice('/Noorulemantajweed'.length);
      }
      if (relPath === '/') relPath = '/index.html';

      const filePath = path.join(distDir, relPath.replace(/^\/+/, ''));
      if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        failedPaths.push(reqUrl);
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, port, failedPaths });
    });
  });
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const events = [];

    ws.addEventListener('open', () => {
      const send = (method, params = {}) =>
        new Promise((res, rej) => {
          const id = nextId++;
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      resolve({ send, events, close: () => ws.close() });
    });

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method) {
        events.push(msg);
      }
    });

    ws.addEventListener('error', reject);
  });
}

async function waitForDebuggerUrl(port) {
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((item) => item.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // Wait and retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Timed out waiting for Edge CDP');
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const { server, port, failedPaths } = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'noor-edge-'));
  const cdpPort = 9249;

  const edgeProc = spawn(
    edgeExe,
    [
      '--headless',
      '--disable-gpu',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank'
    ],
    { stdio: 'ignore' }
  );

  let client = null;
  try {
    const wsUrl = await waitForDebuggerUrl(cdpPort);
    client = await createCdpClient(wsUrl);
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    const evalJs = async (expression) => {
      const out = await client.send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true
      });
      if (out.exceptionDetails) {
        throw new Error(`JS error: ${JSON.stringify(out.exceptionDetails)}`);
      }
      return out.result?.value;
    };

    const snap = async (filename) => {
      const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(outDir, filename), Buffer.from(data, 'base64'));
      console.log('Captured:', filename);
    };

    // --- MOBILE 390x844 ---
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });

    const baseSubpathUrl = `http://127.0.0.1:${port}/Noorulemantajweed/`;
    await client.send('Page.navigate', { url: baseSubpathUrl });
    await delay(1100);

    // Verify no horizontal overflow & >= 48px targets on mobile
    const layoutAudit = await evalJs(`(() => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      const smallBtns = [...document.querySelectorAll('a.noor-btn, button.noor-btn, button.noor-tap-target, a.noor-tap-target')]
        .filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.height < 47 || r.width < 47);
        })
        .map(el => ({ text: el.textContent?.trim(), w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height }));
      return { overflow, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, smallBtns };
    })()`);
    console.log('Mobile 390px layout audit:', JSON.stringify(layoutAudit));

    await snap('mobile-390-night.png');

    // Scroll to Scene 2 (Who is learning?) & pick Daughter
    await evalJs(`(() => {
      document.getElementById('who-is-learning').scrollIntoView({ behavior: 'instant' });
      const btn = [...document.querySelectorAll('.noor-doorway')].find(b => b.textContent.includes('Daughter'));
      btn?.click();
    })()`);
    await delay(450);
    await snap('mobile-390-learner.png');

    // Scroll to Twilight Arches
    await evalJs(`document.getElementById('scene-twilight').scrollIntoView({ behavior: 'instant' })`);
    await delay(450);
    await snap('mobile-390-twilight.png');

    // Scroll to Dawn & enter local first name "Amina"
    await evalJs(`(() => {
      document.getElementById('scene-dawn').scrollIntoView({ behavior: 'instant' });
      const input = document.querySelector('.noor-scene-dawn__name-input');
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, 'Amina');
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    })()`);
    await delay(450);
    await snap('mobile-390-dawn.png');

    // Open Read Mode ("Aa")
    await evalJs(`document.querySelector('.noor-aa-btn')?.click()`);
    await delay(350);
    await snap('mobile-390-readmode.png');
    await evalJs(`document.querySelector('.noor-read-sheet__close')?.click()`);
    await delay(250);

    // Open WhatsApp Sheet
    await evalJs(`document.querySelector('.noor-flame-dock__cta')?.click()`);
    await delay(350);
    await snap('mobile-390-whatsapp.png');
    await evalJs(`document.querySelector('.noor-wa-sheet__close')?.click()`);
    await delay(250);

    // Preview mode (?preview=1) on Night scene with "Test sunburst" active
    await client.send('Page.navigate', { url: `${baseSubpathUrl}?preview=1` });
    await delay(900);
    await evalJs(`(() => {
      const btn = [...document.querySelectorAll('.noor-sunburst__preview-bar button')][0];
      btn?.click();
    })()`);
    await delay(600);
    await snap('mobile-390-preview.png');

    // --- DESKTOP 1440x900 ---
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await client.send('Page.navigate', { url: baseSubpathUrl });
    await delay(900);
    await snap('desktop-1440-night.png');

    await evalJs(`document.getElementById('scene-dawn').scrollIntoView({ behavior: 'instant' })`);
    await delay(450);
    await snap('desktop-1440-dawn.png');

    if (failedPaths.length > 0) {
      throw new Error(`404 paths detected under /Noorulemantajweed/: ${failedPaths.join(', ')}`);
    }
    const consoleErrors = client.events.filter(
      (e) => e.method === 'Runtime.exceptionThrown'
    );
    if (consoleErrors.length > 0) {
      throw new Error(`Runtime exceptions detected: ${JSON.stringify(consoleErrors)}`);
    }
    console.log('Browser verification passed with zero 404s and zero JS exceptions.');
  } finally {
    client?.close();
    edgeProc.kill();
    server.close();
    await delay(300);
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
