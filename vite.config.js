import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Serves root content.json in dev/preview and copies it into dist/ on build,
 * keeping root content.json as the single source of truth across milestones.
 */
function rootContentPlugin() {
  const rootContentPath = path.resolve(process.cwd(), 'content.json');
  return {
    name: 'noor-root-content',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        if (cleanUrl === '/content.json' || cleanUrl.endsWith('/content.json')) {
          if (fs.existsSync(rootContentPath)) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(fs.readFileSync(rootContentPath, 'utf8'));
            return;
          }
        }
        next();
      });
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve(process.cwd(), 'dist');
      if (fs.existsSync(rootContentPath)) {
        fs.copyFileSync(rootContentPath, path.join(outDir, 'content.json'));
      }
      const rootCname = path.resolve(process.cwd(), 'CNAME');
      if (fs.existsSync(rootCname)) {
        fs.copyFileSync(rootCname, path.join(outDir, 'CNAME'));
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), rootContentPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    sourcemap: false,
    minify: 'esbuild'
  }
});
