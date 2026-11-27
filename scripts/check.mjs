// Headless check of the built site: serves docs/ locally, opens every page at 390 and 1440 px, reports console errors,
// sideways scroll, JSON-LD parse errors and writes screenshots. Usage: node scripts/check.mjs <outDir> [port]
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { readdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const out = process.argv[2] || '/tmp/p5gh-shots';
const port = Number(process.argv[3] || 4871);
mkdirSync(out, { recursive: true });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = join(ROOT, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { f = join(ROOT, '404.html'); res.statusCode = 404; }
  res.setHeader('content-type', types[extname(f)] || 'application/octet-stream');
  res.end(readFileSync(f));
}).listen(port);

const base = `http://127.0.0.1:${port}`;
const shell = readdirSync(join(homedir(), 'Library/Caches/ms-playwright')).filter((d) => d.startsWith('chromium_headless_shell'))[0];
const exe = join(homedir(), 'Library/Caches/ms-playwright', shell, 'chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ executablePath: exe, headless: true });
const paths = ['/', '/releases/', '/notes/', ...readdirSync(join(ROOT, 'notes')).filter((d) => !d.endsWith('.html') && d !== 'index.html').map((d) => `/notes/${d}/`), '/nope/'];
let bad = 0;
for (const vp of [{ w: 390, h: 844, n: 'm' }, { w: 1440, h: 900, n: 'd' }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
  for (const p of paths) {
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !(p === '/nope/' && /404/.test(m.text()))) errs.push(m.text()); });
    page.on('pageerror', (e) => errs.push(String(e)));
    page.on('requestfailed', (r) => errs.push('requestfailed ' + r.url()));
    const resp = await page.goto(base + p, { waitUntil: 'networkidle' });
    const info = await page.evaluate(() => {
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { JSON.parse(s.textContent); return 'ok'; } catch (e) { return 'ERR ' + e.message; } });
      return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, ld, h1: document.querySelectorAll('h1').length, h: document.documentElement.scrollHeight,
        small: [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > document.documentElement.clientWidth + 1 && !e.closest('pre, table'); }).slice(0, 3).map((e) => e.tagName + '.' + e.className) };
    });
    const name = (p === '/' ? 'home' : p.replace(/\//g, '_')) + '-' + vp.n;
    await page.screenshot({ path: join(out, `${name}.png`), fullPage: true });
    const flag = errs.length || info.sw > info.cw + 1 || info.ld.some((x) => x !== 'ok') || info.h1 !== 1 && p !== '/nope/';
    if (flag) bad++;
    console.log(`${flag ? 'FAIL' : 'ok  '} ${vp.n} ${resp.status()} ${p} sw=${info.sw}/${info.cw} h=${info.h} ld=${info.ld.join(',') || '-'} errs=${errs.length}${info.small.length ? ' overflow:' + info.small.join(' ') : ''}${errs.length ? ' ' + errs.join(' | ') : ''}`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
server.close();
console.log(bad ? `${bad} problem page(s)` : 'all pages clean');
process.exit(bad ? 1 : 0);
