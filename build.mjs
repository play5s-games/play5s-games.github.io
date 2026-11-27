// Static build for the Play5s developer pages. No dependencies: `node build.mjs` writes docs/.
// GitHub Pages serves docs/ from the main branch at the root of https://play5s-games.github.io/.
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, HOME, RELEASES, NOTES } from './src/content.mjs';
import { FIGURES, NARROW } from './src/figures.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DOCS = join(ROOT, 'docs');
const ORG_ID = 'https://play5s.com/#organization';
const MAIN_SITE_ID = 'https://play5s.com/#website';
const WEBSITE_ID = `${SITE.url}/#website`;

const css = readFileSync(join(ROOT, 'src/style.css'), 'utf8');
const cssName = `style.${createHash('sha1').update(css).digest('hex').slice(0, 8)}.css`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (h) => h.replace(/<pre>[\s\S]*?<\/pre>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const words = (h) => plain(h).split(' ').filter(Boolean).length;
const jsonld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;

const pages = []; // { path, html }

const baseNodes = () => [
  { '@type': 'Organization', '@id': ORG_ID, name: 'Play5s', url: 'https://play5s.com/', logo: { '@type': 'ImageObject', url: 'https://play5s.com/brand/icon-512.png', width: 512, height: 512 }, sameAs: ['https://github.com/play5s-games'] },
  { '@type': 'WebSite', '@id': WEBSITE_ID, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'en', publisher: { '@id': ORG_ID }, about: { '@id': MAIN_SITE_ID } },
];

function layout({ path, title, meta, body, graph, og, noindex = false, current = '' }) {
  if (!noindex) {
    if (title.length > 60) throw new Error(`title > 60 (${title.length}): ${title}`);
    if (meta.length < 120 || meta.length > 160) throw new Error(`meta length ${meta.length} (${path}): ${meta}`);
  }
  const url = `${SITE.url}${path}`;
  const ogUrl = `${SITE.url}${og}`;
  const nav = (href, label) => `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n<meta name="robots" content="index, follow, max-image-preview:large">`}
<meta name="theme-color" content="#14306E">
<meta property="og:type" content="${path === '/' ? 'website' : 'article'}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}: Play5s developer pages">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(meta)}">
<meta name="twitter:image" content="${ogUrl}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/atkinson-hyperlegible-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/bungee-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/${cssName}">
${noindex ? '' : jsonld(graph)}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="mast"><div class="mast-in">
<a class="brand" href="/"><img src="/icon.svg" width="40" height="40" alt=""><span class="brand-name">Play5s<small>Developer notes</small></span></a>
<nav aria-label="Site">${nav('/releases/', 'Release log')}${nav('/notes/', 'Developer notes')}</nav>
</div></header>
<main id="main" tabindex="-1">
${body.replace(/<pre>/g, '<pre tabindex="0">')}
</main>
<footer class="foot"><div class="foot-in">
<p>Developer notes and release log for Play5s, written by the Play5s developers. Updated <time datetime="${SITE.updated}">${SITE.updatedLabel}</time>.</p>
<p>&copy; Play5s. All rights reserved.</p>
</div></footer>
</body>
</html>
`;
}

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([h, t], i) => `<li>${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol></nav>`;
const figure = (key, alt, caption) => {
  const label = (svg) => svg.replace(/role="img" aria-label="[^"]*"/, `role="img" aria-label="${esc(alt)}"`);
  return `<figure class="fig"><div class="fig-wide">${label(FIGURES[key]())}</div><div class="fig-narrow">${label(NARROW[key]())}</div><figcaption>${esc(caption)}</figcaption></figure>`;
};
const thumb = (key) => FIGURES[key]().replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true" focusable="false"');
const mins = (n) => Math.max(1, Math.round(n.words / 220));
const NUM = { 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine', 10: 'Ten', 11: 'Eleven', 12: 'Twelve' };

// compute word counts first
NOTES.forEach((n) => {
  n.words = words(n.lede) + words(n.scope) + n.sections.reduce((a, s) => a + words(s.h2) + words(s.html), 0);
  if (n.words < 900) throw new Error(`${n.slug}: only ${n.words} words`);
});

// ---------------------------------------------------------------- home
function homePage() {
  const latest = RELEASES.days[0];
  const cards = NOTES.map((n) => `<li class="card"><a href="/notes/${n.slug}/">${thumb(n.figure)}<span class="body"><h3>${esc(n.short)}</h3><p>${esc(n.blurb)}</p><span class="mins">${mins(n)} min read</span></span></a></li>`).join('\n');
  const body = `<div class="sheet">
<section class="hero" aria-labelledby="home-h1">
<div>
<h1 id="home-h1">${esc(HOME.h1)}</h1>
<p class="lede"><strong><a href="https://play5s.com/">Play5s</a> is a set of free classic games that run in the browser, and these pages record how it grows and how it is built.</strong> The release log lists what players got each day. The developer notes explain the techniques behind card faces, game sound, a chess engine, an 11-language game page, solitaire helpers, Minesweeper, Sudoku, Nonogram and a backgammon opponent.</p>
<ul class="facts" aria-label="Play5s in numbers">
<li><b>51</b>games open on 27 November 2026</li>
<li><b>11</b>languages, English and ten more</li>
<li><b>7</b>days of releases, 21 to 27 November 2026</li>
</ul>
</div>
<aside class="latest" aria-labelledby="latest-h"><h2 id="latest-h">Latest: ${esc(latest.label)}</h2><p>${esc(latest.head)}.</p><a class="go" href="/releases/">Read the release log</a></aside>
</section>
<section class="band" aria-labelledby="notes-h">
<h2 id="notes-h">Developer notes</h2>
<p>${NUM[NOTES.length] || NOTES.length} short technical write-ups from the Play5s code, each with dated sources. They describe what the games do today and why.</p>
<ul class="cards">
${cards}
</ul>
</section>
<section class="band doc" aria-labelledby="what-h" style="max-width:none">
<h2 id="what-h">What Play5s is</h2>
<p>Play5s makes free classic games you can play in your browser. The promise is in the name: you should be playing within five seconds of arriving, with no download, no account and nothing standing in front of the game. The games are Play5s's own versions of classics whose rules belong to everyone, such as solitaire, hearts, sudoku and chess, and they are built for touch first and work with a mouse and keyboard too.</p>
<p>On 27 November 2026, 51 games were open: ten solitaire games, thirty card games, six puzzles and five board games. Each game has its own page, and the pages come in English, Japanese, Portuguese, Polish, French, Russian, German, Spanish, Italian, Korean and Swedish. The project's own description is on the ${'<a href="https://play5s.com/about/">About Play5s</a>'} page. The source of these pages is public under <a href="https://github.com/play5s-games">Play5s on GitHub</a>.</p>
</section>
</div>`;
  const graph = [
    ...baseNodes(),
    {
      '@type': 'CollectionPage', '@id': `${SITE.url}/#webpage`, url: `${SITE.url}/`, name: HOME.title, description: HOME.meta, inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORG_ID }, dateModified: SITE.updated,
      mainEntity: { '@type': 'ItemList', itemListElement: NOTES.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.title, url: `${SITE.url}/notes/${n.slug}/` })) },
    },
  ];
  pages.push({ path: '/', html: layout({ path: '/', title: HOME.title, meta: HOME.meta, body, graph, og: '/og/home.png', current: '/' }) });
}

// ---------------------------------------------------------------- releases
function releasesPage() {
  const trail = [['/', 'Home'], [null, 'Release log', '/releases/']];
  const days = RELEASES.days.map((d) => `<section class="day" aria-labelledby="d-${d.date}">
<time datetime="${d.date}">${esc(d.label)}</time>
<h2 id="d-${d.date}">${esc(d.head)}</h2>
<ul>
${d.items.map((i) => `<li>${i}</li>`).join('\n')}
</ul>
</section>`).join('\n');
  const rows = RELEASES.perLang.map(([l, n]) => `<tr><th scope="row">${l}</th><td>${n}</td></tr>`).join('');
  const body = `<div class="sheet"><div class="doc" style="max-width:860px">
${crumbs(trail)}
<h1>${esc(RELEASES.h1)}</h1>
<p class="lede">${RELEASES.lede}</p>
<p class="byline">By the Play5s developers. Updated <time datetime="${SITE.updated}">${SITE.updatedLabel}</time>.</p>
${days}
<section class="day" aria-labelledby="langs-h" style="border-top:3px solid var(--rim)">
<span class="tag">Totals</span>
<h2 id="langs-h">Games open per language</h2>
<div class="blk"><p>${RELEASES.tableLead}</p>
<table><caption>Open games per language</caption><thead><tr><th scope="col">Language</th><th scope="col">Games</th></tr></thead><tbody>${rows}</tbody></table></div>
</section>
</div></div>`;
  const graph = [
    ...baseNodes(),
    { '@type': 'CollectionPage', '@id': `${SITE.url}/releases/#webpage`, url: `${SITE.url}/releases/`, name: RELEASES.title, description: RELEASES.meta, inLanguage: 'en', isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORG_ID }, dateModified: SITE.updated },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` }, { '@type': 'ListItem', position: 2, name: 'Release log', item: `${SITE.url}/releases/` }] },
  ];
  pages.push({ path: '/releases/', html: layout({ path: '/releases/', title: RELEASES.title, meta: RELEASES.meta, body, graph, og: '/og/releases.png', current: '/releases/' }) });
}

// ---------------------------------------------------------------- notes index
function notesIndex() {
  const title = 'Play5s Developer Notes: Solitaire, Puzzles, Chess, Cards';
  const meta = 'Eleven technical notes from the Play5s code: card faces, sound, chess, languages, solitaire taps and hints, Minesweeper, Sudoku, Nonogram, backgammon.';
  const items = NOTES.map((n) => `<li class="card"><a href="/notes/${n.slug}/">${thumb(n.figure)}<span class="body"><h2 style="font-size:20px;margin:0 0 6px">${esc(n.short)}</h2><p>${esc(n.blurb)}</p><span class="mins">${mins(n)} min read</span></span></a></li>`).join('\n');
  const body = `<div class="sheet"><div class="doc" style="max-width:none">
${crumbs([['/', 'Home'], [null, 'Developer notes']])}
<h1>Developer notes</h1>
<p class="lede"><strong>${NUM[NOTES.length] || NOTES.length} technical notes from the Play5s code, each with dated sources.</strong> They cover how card faces stay readable on a phone, how the games make their own sound, how a chess opponent thinks inside a browser tab, how one game page holds 11 languages, how solitaire taps, drags, hints and Finish work, how Minesweeper, Sudoku and Nonogram check their puzzles, and how a backgammon opponent counts risk.</p>
<ul class="cards">
${items}
</ul>
</div></div>`;
  const graph = [
    ...baseNodes(),
    { '@type': 'CollectionPage', '@id': `${SITE.url}/notes/#webpage`, url: `${SITE.url}/notes/`, name: title, description: meta, inLanguage: 'en', isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORG_ID }, dateModified: SITE.updated,
      mainEntity: { '@type': 'ItemList', itemListElement: NOTES.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.title, url: `${SITE.url}/notes/${n.slug}/` })) } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` }, { '@type': 'ListItem', position: 2, name: 'Developer notes', item: `${SITE.url}/notes/` }] },
  ];
  pages.push({ path: '/notes/', html: layout({ path: '/notes/', title, meta, body, graph, og: '/og/notes.png', current: '/notes/' }) });
}

// ---------------------------------------------------------------- one note
function notePage(n, i) {
  const path = `/notes/${n.slug}/`;
  const title = `${n.title} | Play5s`.length <= 60 ? `${n.title} | Play5s` : n.title;
  const prev = NOTES[i - 1], next = NOTES[i + 1];
  const sections = n.sections.map((s) => `<section id="${s.id}" aria-labelledby="${s.id}-h">
<h2 id="${s.id}-h">${esc(s.h2)}</h2>
${s.id === (n.figureIn || n.sections[0].id) ? figure(n.figure, n.figureAlt, n.caption) : ''}
${s.html.trim()}
</section>`).join('\n');
  const sources = `<aside class="sources" aria-labelledby="src-${n.slug}"><h2 id="src-${n.slug}">Sources</h2><ol>${n.sources.map(([t, u, when]) => `<li>${u ? `<a href="${u}" rel="noopener">${esc(t)}</a>` : esc(t)}. <span class="when">${esc(when)}.</span></li>`).join('')}</ol></aside>`;
  const body = `<div class="sheet"><article class="doc">
${crumbs([['/', 'Home'], ['/notes/', 'Developer notes'], [null, n.short]])}
<header>
<h1>${esc(n.h1)}</h1>
<p class="lede">${n.lede}</p>
<p class="scope">${esc(n.scope)}</p>
<p class="byline">By the Play5s developers. Published <time datetime="${SITE.published}">${SITE.updatedLabel}</time>. ${mins(n)} minute read.</p>
</header>
${sections}
${sources}
<nav class="pager" aria-label="More notes">
${prev ? `<a class="prev" href="/notes/${prev.slug}/" rel="prev"><span>Previous note</span>${esc(prev.short)}</a>` : ''}
${next ? `<a class="next" href="/notes/${next.slug}/" rel="next"><span>Next note</span>${esc(next.short)}</a>` : `<a class="next" href="/notes/"><span>All notes</span>Developer notes</a>`}
</nav>
</article></div>`;
  const graph = [
    ...baseNodes(),
    {
      '@type': 'TechArticle', '@id': `${SITE.url}${path}#article`, headline: n.h1, name: n.title, description: n.meta, url: `${SITE.url}${path}`,
      mainEntityOfPage: `${SITE.url}${path}`, inLanguage: 'en', datePublished: SITE.published, dateModified: SITE.updated,
      author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, isPartOf: { '@id': WEBSITE_ID },
      image: `${SITE.url}/og/${n.slug}.png`, articleSection: n.sections.map((s) => s.h2), wordCount: n.words,
    },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` }, { '@type': 'ListItem', position: 2, name: 'Developer notes', item: `${SITE.url}/notes/` }, { '@type': 'ListItem', position: 3, name: n.short, item: `${SITE.url}${path}` }] },
  ];
  pages.push({ path, html: layout({ path, title, meta: n.meta, body, graph, og: `/og/${n.slug}.png`, current: '/notes/' }) });
}

function notFound() {
  const body = `<div class="sheet"><div class="doc"><h1>This page is not here</h1><p class="lede">The address may have changed. The <a href="/">home page</a> lists the release log and every developer note.</p></div></div>`;
  let h = layout({ path: '/404.html', title: 'Page not found | Play5s Developer Notes', meta: 'This address is not part of the Play5s developer pages. Go back to the home page for the release log and every developer note.', body, graph: baseNodes(), og: '/og/home.png', noindex: true });
  pages.push({ path: '/404.html', html: h, raw: true });
}

homePage(); releasesPage(); notesIndex(); NOTES.forEach(notePage); notFound();

// ---------------------------------------------------------------- checks
// Optional word list: P5_BANNED_FILE may point at a file holding one regular expression.
const BANNED = process.env.P5_BANNED_FILE ? new RegExp(readFileSync(process.env.P5_BANNED_FILE, 'utf8').trim(), 'i') : /(?!)/;
const known = new Set(pages.map((p) => (p.raw ? p.path : p.path)));
for (const p of pages) {
  const h = p.html;
  const visible = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  const bad = visible.match(BANNED);
  if (bad) throw new Error(`${p.path}: banned word "${bad[0]}"`);
  if ((visible.match(/—/g) || []).length > 0) throw new Error(`${p.path}: em dash`);
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) throw new Error(`${p.path}: ${h1s} h1`);
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.find((x, i) => ids.indexOf(x) !== i);
  if (dup) throw new Error(`${p.path}: duplicate id ${dup}`);
  for (const m of h.matchAll(/<a [^>]*href="(\/[^"#]*)"/g)) {
    const t = m[1];
    if (/\.(css|svg|png|ico|txt)$/.test(t)) continue;
    if (!known.has(t) && !known.has(t + 'index.html')) throw new Error(`${p.path}: broken internal link ${t}`);
  }
}
NOTES.forEach((n) => console.log(`${n.slug}: ${n.words} words, title ${(`${n.title} | Play5s`.length <= 60 ? `${n.title} | Play5s` : n.title).length}, meta ${n.meta.length}`));

// ---------------------------------------------------------------- write
rmSync(DOCS, { recursive: true, force: true });
mkdirSync(DOCS, { recursive: true });
cpSync(join(ROOT, 'public'), DOCS, { recursive: true });
writeFileSync(join(DOCS, cssName), css);
writeFileSync(join(DOCS, '.nojekyll'), '');
for (const p of pages) {
  if (p.raw) { writeFileSync(join(DOCS, p.path.slice(1)), p.html); continue; }
  const dir = join(DOCS, p.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), p.html);
}
const urls = pages.filter((p) => !p.raw).map((p) => p.path);
writeFileSync(join(DOCS, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE.url}${u}</loc><lastmod>${SITE.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];
writeFileSync(join(DOCS, 'robots.txt'), `User-agent: *\nAllow: /\n\n${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`built ${urls.length} pages + 404 into docs/ (${readdirSync(DOCS).length} entries at the root)`);
