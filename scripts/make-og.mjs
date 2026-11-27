// Renders the 1200x630 share images into public/og/. Needs playwright-core and a Chromium headless shell on the machine.
// Usage: node scripts/make-og.mjs   (then run node build.mjs so docs/ picks them up)
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { homedir, tmpdir } from 'node:os';
import { readdirSync } from 'node:fs';
import { HOME, RELEASES, NOTES } from '../src/content.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public/og');
mkdirSync(OUT, { recursive: true });
const font = (f) => pathToFileURL(join(ROOT, 'public/fonts', f)).href;
const icon = readFileSync(join(ROOT, 'public/icon.svg'), 'utf8');
const items = [
  ['home', HOME.h1, 'Free classic browser games, day by day'],
  ['releases', RELEASES.h1, 'Games, languages and changes, 21 to 27 November 2026'],
  ['notes', 'Developer notes', 'Cards, solitaire, puzzles, chess and backgammon'],
  ...NOTES.map((n) => [n.slug, n.h1, 'Play5s developer note']),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = (title, sub) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(${font('bungee-400-latin.woff2')})}
@font-face{font-family:A;font-weight:700;src:url(${font('atkinson-hyperlegible-700-latin.woff2')})}
html,body{margin:0}body{width:1200px;height:630px;background:#E4C79F radial-gradient(circle at 14px 14px,#C29A6C 0 3.2px,transparent 3.6px) 0 0/28px 28px;position:relative;overflow:hidden;font-family:A,sans-serif}
.top{position:absolute;left:0;right:0;top:0;height:92px;background:#14306E;border-bottom:8px solid #FFCE1F;display:flex;align-items:center;padding:0 56px;gap:18px;color:#fff;font:400 34px B}
.top svg{width:56px;height:56px;border-radius:14px}.top small{font:700 20px A;letter-spacing:.14em;text-transform:uppercase;color:#FFCE1F;margin-left:6px}
.card{position:absolute;left:56px;right:56px;top:150px;bottom:64px;background:#fff;border-radius:28px;box-shadow:0 10px 0 rgba(0,0,0,.12);padding:48px 56px;display:flex;flex-direction:column;justify-content:center}
h1{margin:0;font:400 ${title.length > 44 ? 60 : 72}px/1.08 B;color:#14306E;text-wrap:balance}
p{margin:26px 0 0;font:700 32px A;color:#D7261E}
.tag{position:absolute;left:88px;top:-14px;width:96px;height:28px;border-radius:14px;background:#FFCE1F}
</style><div class="top">${icon.replace('width="512" height="512"', '')}<span>Play5s<small>Developer notes</small></span></div><div class="card"><div class="tag"></div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>`;

const shell = readdirSync(join(homedir(), 'Library/Caches/ms-playwright')).filter((d) => d.startsWith('chromium_headless_shell'))[0];
const browser = await chromium.launch({ executablePath: join(homedir(), 'Library/Caches/ms-playwright', shell, 'chrome-headless-shell-mac-arm64/chrome-headless-shell') });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, title, sub] of items) {
  const f = join(tmpdir(), `p5gh-og-${name}.html`);
  writeFileSync(f, html(title, sub));
  await page.goto(pathToFileURL(f).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  console.log('og', name);
}
await browser.close();
