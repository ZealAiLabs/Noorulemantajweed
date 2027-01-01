import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const edgePaths = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const edgeExe = edgePaths.find((p) => fs.existsSync(p));
if (!edgeExe) {
  console.error('Microsoft Edge not found for banner rendering.');
  process.exit(1);
}

const outPath = path.resolve(process.cwd(), 'public', 'og-banner.png');
const tempHtml = path.join(os.tmpdir(), 'noor-og-banner.html');

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background:
      radial-gradient(60% 80% at 24% 52%, rgba(192, 124, 36, 0.24) 0%, transparent 70%),
      linear-gradient(135deg, #020813 0%, #002850 58%, #0a2444 100%);
    color: #FBF7EF;
    font-family: 'Iowan Old Style', Georgia, serif;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 56px 76px;
  }
  .left {
    width: 390px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .right {
    flex: 1;
    padding-left: 48px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .kicker {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 20px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #F5D89E;
    font-weight: 700;
  }
  h1 {
    font-size: 62px;
    line-height: 1.08;
    font-weight: 600;
    color: #FBF7EF;
  }
  .sub {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 25px;
    line-height: 1.4;
    color: rgba(251, 247, 239, 0.86);
  }
  .pill {
    display: inline-block;
    align-self: flex-start;
    margin-top: 8px;
    padding: 14px 28px;
    border-radius: 999px;
    background: linear-gradient(135deg, #D69134 0%, #C07C24 100%);
    color: #061322;
    font-family: system-ui, sans-serif;
    font-size: 22px;
    font-weight: 700;
  }
</style>
</head>
<body>
  <div class="left">
    <svg width="360" height="350" viewBox="0 0 400 390" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="arc" d="M 75,252 L 75,179 C 75,126 140,84 182,69 Q 200,63 218,69 C 260,84 325,126 325,179 L 325,252" />
      </defs>
      <path d="M 200,28 C 142,56 58,107 46,174 L 44,296 C 40,299 38,303 42,308 C 62,312 96,315 126,320 C 162,326 184,334 200,344 C 216,334 238,326 274,320 C 304,315 338,312 358,308 C 362,303 360,299 356,296 L 354,174 C 342,107 258,56 200,28 Z" fill="#002850" stroke="#C07C24" stroke-width="2.5"/>
      <path d="M 200,38 C 147,64 67,112 56,175 L 54,294 C 84,300 124,305 162,312 C 182,316 192,322 200,328 C 208,322 218,316 238,312 C 276,305 316,300 346,294 L 344,175 C 333,112 253,64 200,38 Z" fill="#FCF9F2"/>
      <path d="M 200,46 C 146,72 78,118 62,176 L 61,258 L 89,258 L 89,180 C 100,132 156,94 200,80 C 244,94 300,132 311,180 L 311,258 L 339,258 L 338,176 C 322,118 254,72 200,46 Z" fill="#002850"/>
      <text fill="#FFFFFF" font-size="14.2" font-weight="700" letter-spacing="1.15" dominant-baseline="central" font-family="system-ui, sans-serif">
        <textPath href="#arc" startOffset="50%" text-anchor="middle">NOOR UL IMAN ISLAMIC INSTITUTE</textPath>
      </text>
      <g fill="#C07C24">
        <polygon points="136,124.8 138.1,129.4 142.8,129.8 139,132.9 140.2,137.8 136,135 131.8,137.8 133,132.9 129.2,129.8 133.9,129.4"/>
        <polygon points="166,108 168.3,113.1 173.6,113.5 169.4,117 170.7,122.5 166,119.4 161.3,122.5 162.6,117 158.4,113.5 163.7,113.1"/>
        <polygon points="200,96.6 202.7,102.6 208.9,103.1 204,107.2 205.5,113.6 200,110 194.5,113.6 196,107.2 191.1,103.1 197.3,102.6"/>
        <polygon points="234,108 236.3,113.1 241.6,113.5 237.4,117 238.7,122.5 234,119.4 229.3,122.5 230.6,117 226.4,113.5 231.7,113.1"/>
        <polygon points="264,124.8 266.1,129.4 270.8,129.8 267,132.9 268.2,137.8 264,135 259.8,137.8 261,132.9 257.2,129.8 261.9,129.4"/>
      </g>
      <g transform="translate(200 208)">
        <path d="M -2,-36 L -3,-60 L 0,-86 L 3,-60 L 2,-36 Z" fill="#C07C24"/>
        <path d="M -1.5,-36 L -2.5,-54 L 0,-68 L 2.5,-54 L 1.5,-36 Z" fill="#C07C24" transform="rotate(-17)"/>
        <path d="M -1.5,-36 L -2.5,-54 L 0,-68 L 2.5,-54 L 1.5,-36 Z" fill="#C07C24" transform="rotate(17)"/>
        <path d="M -2,-36 L -3,-60 L 0,-81 L 3,-60 L 2,-36 Z" fill="#C07C24" transform="rotate(-34)"/>
        <path d="M -2,-36 L -3,-60 L 0,-81 L 3,-60 L 2,-36 Z" fill="#C07C24" transform="rotate(34)"/>
        <path d="M -1.5,-36 L -2.5,-54 L 0,-67 L 2.5,-54 L 1.5,-36 Z" fill="#C07C24" transform="rotate(-51)"/>
        <path d="M -1.5,-36 L -2.5,-54 L 0,-67 L 2.5,-54 L 1.5,-36 Z" fill="#C07C24" transform="rotate(51)"/>
        <path d="M -2,-36 L -3,-60 L 0,-80 L 3,-60 L 2,-36 Z" fill="#C07C24" transform="rotate(-68)"/>
        <path d="M -2,-36 L -3,-60 L 0,-80 L 3,-60 L 2,-36 Z" fill="#C07C24" transform="rotate(68)"/>
        <path d="M -1.5,-36 L -2.5,-55 L 0,-72 L 2.5,-55 L 1.5,-36 Z" fill="#C07C24" transform="rotate(-85)"/>
        <path d="M -1.5,-36 L -2.5,-55 L 0,-72 L 2.5,-55 L 1.5,-36 Z" fill="#C07C24" transform="rotate(85)"/>
      </g>
      <path d="M 198,225 C 182,215 176,195 186,176 C 193,163 200,154 197,142 C 205,149 211,160 206,174 C 202,184 195,191 197,201 C 198,207 202,210 201,216 C 200,220 199,223 198,225 Z" fill="#C07C24"/>
      <path d="M 203,224 C 217,214 222,195 213,176 C 211,171 208,167 209,163 C 215,170 223,183 220,200 C 218,212 211,220 203,224 Z" fill="#C07C24"/>
      <path d="M 197,236 C 172,226 138,224 109,229 L 97,264 C 132,262 169,268 197,281 Z" fill="#002850"/>
      <path d="M 203,236 C 228,226 262,224 291,229 L 303,264 C 268,262 231,268 203,281 Z" fill="#002850"/>
      <path d="M 101,238 L 86,271 C 126,272 167,282 200,305 C 233,282 274,272 314,271 L 299,238 L 294,242 L 305,266 C 269,267 231,277 200,295 C 169,277 131,267 95,266 L 106,242 Z" fill="#C07C24"/>
      <path d="M 189,308 C 164,312 135,316 112,324 C 106,331 116,341 134,344 C 142,340 132,333 130,330 C 148,325 170,322 189,317 Z" fill="#002850"/>
      <path d="M 211,308 C 236,312 265,316 288,324 C 294,331 284,341 266,344 C 258,340 268,333 270,330 C 252,325 230,322 211,317 Z" fill="#002850"/>
      <rect x="191" y="307" width="18" height="6" rx="2" fill="#002850"/>
      <path d="M 192,315 L 208,315 L 213,337 L 200,368 L 187,337 Z" fill="#002850"/>
      <circle cx="200" cy="336" r="2.6" fill="#FCF9F2"/>
      <line x1="200" y1="338.5" x2="200" y2="365" stroke="#FCF9F2" stroke-width="1.6"/>
    </svg>
  </div>
  <div class="right">
    <div class="kicker">Noor ul Iman Islamic Institute</div>
    <h1>Live 1-to-1 Quran classes</h1>
    <div class="sub">3000+ students taught since 2021 · Female teachers &amp; qualified Qari · Free demo lesson</div>
    <div class="pill">WhatsApp +92 318 4400920</div>
  </div>
</body>
</html>`;

fs.writeFileSync(tempHtml, html, 'utf8');
execFileSync(edgeExe, [
  '--headless',
  '--disable-gpu',
  '--hide-scrollbars',
  '--window-size=1200,630',
  `--screenshot=${outPath}`,
  `file:///${tempHtml.replace(/\\/g, '/')}`
]);
fs.unlinkSync(tempHtml);
console.log('Generated OG banner:', outPath);
