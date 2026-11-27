// Hand-drawn SVG figures for the notes. No third-party artwork. Colours are the Play5s palette.
import { MORE, MORE_NARROW } from './figures2.mjs';
const INK = '#2A1B0F', NAVY = '#14306E', RED = '#D7261E', YEL = '#FFCE1F', PAPER = '#FFF8E8', WHITE = '#FFFFFF', BLUE = '#1F4FB4', SOFT = '#5A3E26';
const SUIT = {
  h: 'M5 9.2C1.9 7 .4 5.4.4 3.4A2.4 2.4 0 0 1 5 2.3a2.4 2.4 0 0 1 4.6 1.1C9.6 5.4 8.1 7 5 9.2z',
  d: 'M5 .4 9 5 5 9.6 1 5z',
  s: 'M5 .4C2.4 3 .5 4.6.5 6.4a2.1 2.1 0 0 0 3.7 1.3L3.6 9.6h2.8l-.6-1.9a2.1 2.1 0 0 0 3.7-1.3C9.5 4.6 7.6 3 5 .4z',
  c: 'M5 .6a2.1 2.1 0 0 1 1.9 3.1 2.1 2.1 0 1 1-.9 3.5l.6 2.4H3.4l.6-2.4a2.1 2.1 0 1 1-.9-3.5A2.1 2.1 0 0 1 5 .6z',
};
const col = (k) => (k === 'h' || k === 'd' ? RED : INK);
const pip = (k, x, y, size, flip = false) =>
  `<path d="${SUIT[k]}" fill="${col(k)}" transform="translate(${x} ${y})${flip ? ' rotate(180)' : ''} translate(${-size / 2} ${-size / 2}) scale(${size / 10})"/>`;
const T = (x, y, s, fill = INK, extra = '') => `<text x="${x}" y="${y}" fill="${fill}" ${extra}>${s}</text>`;
const wrap = (vb, body, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, system-ui, sans-serif">${body}</svg>`;

// the seven of hearts in the compact layout: standard pip positions squeezed into the body
const PIPS7 = [[32, 32], [68, 32], [50, 51], [32, 70], [68, 70], [32, 108, 1], [68, 108, 1]];
const SM = { suitY: 59, cx: 60, px: 0.95, pipY: 98.5, py: 0.8, pip: 16 };
function compactFace(k, rank, body = true, zones = false) {
  let s = `<rect x="1" y="1" width="98" height="138" rx="8" fill="${WHITE}" stroke="${INK}" stroke-width="1.4"/>`;
  if (zones) s += `<rect x="2" y="2" width="96" height="50" rx="7" fill="${YEL}" opacity=".38"/><rect x="2" y="52" width="32" height="86" rx="5" fill="${BLUE}" opacity=".16"/>`;
  s += T(6, 34, rank, col(k), 'font-size="36" font-weight="700" letter-spacing="-2"') + pip(k, 82, 19, 20) + pip(k, 17, SM.suitY, 18);
  if (body) s += PIPS7.map(([x, y, f]) => pip(k, SM.cx + (x - 50) * SM.px, SM.pipY + (y - 70) * SM.py, SM.pip, !!f)).join('');
  return s;
}
const at = (x, y, sc, inner) => `<g transform="translate(${x} ${y}) scale(${sc})">${inner}</g>`;

export const FIGURES = {
  // ---------------------------------------------------------------- cards
  cards() {
    let b = `<rect width="760" height="352" rx="14" fill="${PAPER}"/>`;
    b += at(34, 34, 1.9, compactFace('h', '7', true, true));
    // leader lines + labels
    const L = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${NAVY}" stroke-width="1.4" fill="none"/><circle cx="${x1}" cy="${y1}" r="3" fill="${NAVY}"/>`;
    b += L(34 + 14 * 1.9, 34 + 28 * 1.9, 250, 62) + T(256, 66, 'rank: x 6, baseline 34', NAVY, 'font-size="14" font-weight="700"');
    b += L(34 + 82 * 1.9, 34 + 19 * 1.9, 250, 100) + T(256, 104, 'suit in the strip: (82, 19), size 20', NAVY, 'font-size="14" font-weight="700"');
    b += L(34 + 17 * 1.9, 34 + 59 * 1.9, 250, 150) + T(256, 154, 'suit again on the edge: (17, 59), size 18', NAVY, 'font-size="14" font-weight="700"');
    b += L(34 + 62 * 1.9, 34 + 100 * 1.9, 250, 208) + T(256, 212, 'body: standard pips, 95% wide, 80% tall', NAVY, 'font-size="14" font-weight="700"');
    b += `<rect x="256" y="236" width="16" height="12" fill="${YEL}" opacity=".6"/>` + T(278, 247, 'visible in a solitaire column', INK, 'font-size="14"');
    b += `<rect x="256" y="258" width="16" height="12" fill="${BLUE}" opacity=".3"/>` + T(278, 269, 'visible in a fanned hand', INK, 'font-size="14"');
    // a column: only the top strip of each card shows
    const cs = [['9', 's'], ['6', 'h'], ['K', 'c'], ['4', 'd'], ['8', 'h']];
    let col1 = '';
    cs.forEach(([r, k], i) => { col1 += at(0, i * 20, 0.62, compactFace(k, r, i === cs.length - 1)); });
    b += `<g transform="translate(560 34)">${col1}</g>` + T(560, 220, 'column: top strip', SOFT, 'font-size="14" font-weight="700"');
    // a fan: only the left edge of each card shows
    let fan = '';
    ['Q', '3', '10', 'A'].forEach((r, i, a) => { fan += at(i * 26, 0, 0.62, compactFace(['s', 'd', 'h', 'c'][i], r, i === a.length - 1)); });
    b += `<g transform="translate(560 236)">${fan}</g>` + T(560, 340, 'fan: left edge', SOFT, 'font-size="14" font-weight="700"');
    return wrap('0 0 760 352', b, 'Compact playing card face with labelled parts, a solitaire column and a fanned hand');
  },

  // ---------------------------------------------------------------- sound
  sound() {
    let b = `<rect width="760" height="300" rx="14" fill="${PAPER}"/>`;
    const box = (x, y, w, h, lines, fill = WHITE, stroke = NAVY) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
      lines.map((t, i) => T(x + w / 2, y + 22 + i * 18, t, i === 0 ? NAVY : SOFT, `font-size="${i === 0 ? 15 : 13}" font-weight="${i === 0 ? 700 : 400}" text-anchor="middle"`)).join('');
    const arrow = (x1, y, x2) => `<path d="M${x1} ${y} H${x2 - 6}" stroke="${NAVY}" stroke-width="2"/><path d="M${x2 - 8} ${y - 5} L${x2} ${y} L${x2 - 8} ${y + 5}" fill="${NAVY}"/>`;
    const arr = (d, hx, hy) => `<path d="${d}" stroke="${NAVY}" stroke-width="2" fill="none"/><path d="M${hx - 8} ${hy - 5} L${hx} ${hy} L${hx - 8} ${hy + 5}" fill="${NAVY}"/>`;
    b += box(18, 20, 128, 50, ['Oscillator', 'sine or triangle']) + box(18, 100, 128, 50, ['Noise buffer', '0.5 s, random start']);
    b += box(176, 100, 118, 50, ['Band-pass', 'filter']);
    b += arr('M146 45 H300 V70 H312', 312, 70) + T(190, 38, 'tone path', SOFT, 'font-size="13"');
    b += arr('M146 125 H176', 176, 125) + arr('M294 125 H300 V100 H312', 312, 100) + T(190, 172, 'noise path', SOFT, 'font-size="13"');
    b += box(312, 55, 118, 62, ['Gain envelope', '4 ms attack', 'exponential decay'].slice(0, 2));
    b += arrow(430, 86, 448) + box(448, 58, 96, 56, ['Repeat gain', 'x 0.82 each']);
    b += arrow(544, 86, 562) + box(562, 30, 90, 44, ['Master', '0.5']) + box(562, 98, 90, 44, ['Limiter', '6 : 1']);
    b += `<path d="M607 74 V98" stroke="${NAVY}" stroke-width="2"/>` + arrow(652, 120, 690) + T(698, 124, 'out', NAVY, 'font-size="14" font-weight="700"');
    // envelope plot
    const px = 40, py = 262, w = 300, h = 70;
    b += `<path d="M${px} ${py} H${px + w}" stroke="${INK}" stroke-width="1.5"/><path d="M${px} ${py - h - 8} V${py}" stroke="${INK}" stroke-width="1.5"/>`;
    b += `<path d="M${px} ${py} L${px + 14} ${py - h} C${px + 70} ${py - h * 0.42}, ${px + 150} ${py - h * 0.1}, ${px + w} ${py}" fill="none" stroke="${RED}" stroke-width="3"/>`;
    b += T(px + 22, py - h - 4, 'peak', INK, 'font-size="13"') + T(px + 160, py - 22, 'exponential decay to 0.0001', INK, 'font-size="13"') + T(px, py + 16, 'time (starts at 0.0001, never 0)', SOFT, 'font-size="13"');
    // filter sweep
    const qx = 410;
    b += `<path d="M${qx} ${py} H${qx + 300}" stroke="${INK}" stroke-width="1.5"/><path d="M${qx} ${py - h - 8} V${py}" stroke="${INK}" stroke-width="1.5"/>`;
    b += `<path d="M${qx} ${py - 12} C${qx + 120} ${py - 16}, ${qx + 200} ${py - 40}, ${qx + 300} ${py - h}" fill="none" stroke="${BLUE}" stroke-width="3"/>`;
    b += T(qx + 6, py - h + 6, 'filter frequency: 900 to 2600 Hz', INK, 'font-size="13"') + T(qx, py + 16, 'the "lift" swish: 90 ms of noise', SOFT, 'font-size="13"');
    return wrap('0 0 760 300', b, 'Signal chain of one effect and two small plots: a tone envelope and a filter sweep');
  },

  // ---------------------------------------------------------------- chess
  chess() {
    let b = `<rect width="760" height="290" rx="14" fill="${PAPER}"/>`;
    const x0 = 40, y0 = 58, bh = 26, budget = 640;
    const cost = [24, 52, 86, 150, 190, 330]; // nodes spent by each iteration (not to scale)
    const fills = [NAVY, BLUE, '#3F6FD0', '#6B92E0', '#93AEEA'];
    const off = [0, 18, 36, 0, 18, 0];
    b += T(x0, 34, 'one search, nodes counted left to right', NAVY, 'font-size="15" font-weight="700"');
    b += `<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#F3D9D6"/><path d="M0 0V8" stroke="${RED}" stroke-width="3"/></pattern></defs>`;
    let x = x0;
    cost.forEach((w, i) => {
      const over = i === 5;
      const end = over ? x0 + budget + 46 : x + w;
      b += `<rect x="${x}" y="${y0}" width="${end - x}" height="${bh}" rx="3" fill="${over ? 'url(#hatch)' : fills[i]}" stroke="${over ? RED : NAVY}" stroke-width="1.5"/>`;
      b += `<path d="M${x + 4} ${y0 + bh} V${y0 + bh + 8 + off[i]}" stroke="${over ? RED : NAVY}" stroke-width="1"/>`;
      b += T(x + 7, y0 + bh + 20 + off[i], `depth ${i + 1}`, over ? RED : NAVY, 'font-size="12" font-weight="700"');
      x += w;
    });
    b += `<path d="M${x0 + budget} ${y0 - 16} V${y0 + bh + 6}" stroke="${RED}" stroke-width="3"/>` + T(x0 + budget - 6, y0 - 8, 'node budget', RED, 'font-size="14" font-weight="700" text-anchor="end"');
    b += T(x0 + budget + 8, y0 - 8, 'stop', RED, 'font-size="13"');
    b += `<path d="M${x0 + 420} ${y0 + bh + 66} V${y0 + bh + 96}" stroke="${NAVY}" stroke-width="2" fill="none"/><path d="M${x0 + 414} ${y0 + bh + 90} L${x0 + 420} ${y0 + bh + 98} L${x0 + 426} ${y0 + bh + 90}" fill="${NAVY}"/>`;
    b += `<rect x="${x0 + 270}" y="${y0 + bh + 100}" width="300" height="50" rx="8" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/>` + T(x0 + 420, y0 + bh + 122, 'Reply: best move of depth 5', NAVY, 'font-size="15" font-weight="700" text-anchor="middle"') + T(x0 + 420, y0 + bh + 141, 'the unfinished depth 6 is discarded', SOFT, 'font-size="13" text-anchor="middle"');
    b += T(x0, y0 + bh + 124, 'A level = deepest iteration + node count.', INK, 'font-size="14"') + T(x0, y0 + bh + 144, 'No clock: every device searches the same amount.', INK, 'font-size="14"');
    return wrap('0 0 760 290', b, 'Iterative deepening under a node budget, with the last unfinished iteration discarded');
  },

  // ---------------------------------------------------------------- i18n
  i18n() {
    let b = `<rect width="760" height="330" rx="14" fill="${PAPER}"/>`;
    const ico = (x, y, kind) => {
      const p = {
        undo: `<path d="M${x - 5} ${y + 2} a6 6 0 1 1 3 5" fill="none" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 9} ${y} l4 -5 l3 5z" fill="${NAVY}"/>`,
        hint: `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 3} ${y + 8} h6" stroke="${NAVY}" stroke-width="2"/>`,
        add: `<path d="M${x - 6} ${y} h12 M${x} ${y - 6} v12" stroke="${NAVY}" stroke-width="2.4"/>`,
        done: `<path d="M${x - 6} ${y} l4 5 l8 -10" fill="none" stroke="${NAVY}" stroke-width="2.4"/>`,
      };
      return p[kind];
    };
    const pill = (x, y, w, label, kind, fs = 14, hl = false) =>
      `<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="${hl ? '#FFF1B8' : WHITE}" stroke="${NAVY}" stroke-width="1.8"/>` +
      (kind ? ico(x + 17, y + 15, kind) : '') + (label ? T(x + (kind ? 30 : w / 2), y + 20, label, NAVY, `font-size="${fs}" font-weight="700" ${kind ? '' : 'text-anchor="middle"'}`) : '');
    const x0 = 84, edge = 600;
    const rows = [
      { y: 40, name: 'start', st: 'over', parts: [[76, 'Undo', 'undo'], [68, 'Hint', 'hint'], [64, 'New', 'add'], [84, 'Finish', 'done'], [330, '3 Durchgänge', 'add', 14]] },
      { y: 94, name: 'step 1', st: 'over', parts: [[36, '', 'undo'], [36, '', 'hint'], [64, 'New', 'add'], [84, 'Finish', 'done'], [330, '3 Durchgänge', 'add', 14]] },
      { y: 148, name: 'step 2', st: 'fit', parts: [[36, '', 'undo'], [36, '', 'hint'], [36, '', 'add'], [36, '', 'done'], [330, '3 Durchgänge', 'add', 14]] },
      { y: 202, name: 'step 3', st: 'grey', parts: [[36, '', 'undo'], [36, '', 'hint'], [36, '', 'add'], [36, '', 'done'], [290, '3 Durchgänge', null, 14]] },
      { y: 256, name: 'step 4', st: 'grey', parts: [[36, '', 'undo'], [36, '', 'hint'], [36, '', 'add'], [36, '', 'done'], [210, '3 Durchgänge', null, 10]] },
    ];
    b += `<path d="M${edge} 24 V292" stroke="${RED}" stroke-width="2.5" stroke-dasharray="6 5"/>` + T(edge - 6, 18, 'screen edge', RED, 'font-size="12" font-weight="700" text-anchor="end"');
    rows.forEach((r) => {
      b += `<g opacity="${r.st === 'grey' ? 0.42 : 1}">` + T(14, r.y + 18, r.name, SOFT, 'font-size="13" font-weight="700"');
      let x = x0;
      r.parts.forEach(([w, label, kind, fs]) => { b += pill(x, r.y, w, label, kind, fs || 14); x += w + 8; });
      b += '</g>';
      const msg = { over: ['overflows', RED], fit: ['fits: stop', '#0E7C45'], grey: ['if needed', SOFT] }[r.st];
      b += T(14, r.y + 38, msg[0], msg[1], 'font-size="12" font-weight="700"');
    });
    return wrap('0 0 760 330', b, 'Control bar at five fit steps, from full labels to icon-only buttons and a smaller mode label');
  },
};

export const FIGURE_IDS = Object.keys(FIGURES);

// Portrait versions for narrow screens (viewBox 400 wide): same content, laid out top to bottom so the labels stay readable at 360 to 390 px.
const pillN = (x, y, w, label, kind, fs = 12) => {
  const ic = {
    undo: `<path d="M${x + 10} ${y + 12} a6 6 0 1 1 -1 6" fill="none" stroke="${NAVY}" stroke-width="1.8"/><path d="M${x + 6} ${y + 11} l4 -5 l3 5z" fill="${NAVY}"/>`,
    hint: `<circle cx="${x + 15}" cy="${y + 13}" r="4.5" fill="none" stroke="${NAVY}" stroke-width="1.8"/><path d="M${x + 12} ${y + 21} h6" stroke="${NAVY}" stroke-width="1.8"/>`,
    add: `<path d="M${x + 9} ${y + 15} h12 M${x + 15} ${y + 9} v12" stroke="${NAVY}" stroke-width="2.2"/>`,
    done: `<path d="M${x + 9} ${y + 15} l4 5 l8 -10" fill="none" stroke="${NAVY}" stroke-width="2.2"/>`,
  };
  return `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${WHITE}" stroke="${NAVY}" stroke-width="1.6"/>` + (kind ? ic[kind] : '') +
    (label ? T(x + (kind ? 27 : w / 2), y + 19, label, NAVY, `font-size="${fs}" font-weight="700" ${kind ? '' : 'text-anchor="middle"'}`) : '');
};

export const NARROW = {
  cards() {
    let b = `<rect width="400" height="476" rx="14" fill="${PAPER}"/>`;
    b += at(16, 16, 1.55, compactFace('h', '7', true, true));
    const L = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${NAVY}" stroke-width="1.3" fill="none"/><circle cx="${x1}" cy="${y1}" r="2.6" fill="${NAVY}"/>`;
    const f = 'font-size="13" font-weight="700"';
    b += L(16 + 14 * 1.55, 16 + 28 * 1.55, 190, 44) + T(194, 38, 'rank at (6, 34)', NAVY, f);
    b += L(16 + 82 * 1.55, 16 + 19 * 1.55, 190, 78) + T(194, 72, 'suit in the strip,', NAVY, f) + T(194, 88, '(82, 19), size 20', NAVY, f);
    b += L(16 + 17 * 1.55, 16 + 59 * 1.55, 190, 134) + T(194, 128, 'suit again on the edge,', NAVY, f) + T(194, 144, '(17, 59), size 18', NAVY, f);
    b += L(16 + 62 * 1.55, 16 + 100 * 1.55, 190, 190) + T(194, 184, 'body: standard pips,', NAVY, f) + T(194, 200, '95% wide, 80% tall', NAVY, f);
    b += `<rect x="194" y="214" width="14" height="11" fill="${YEL}" opacity=".6"/>` + T(214, 224, 'solitaire column', INK, 'font-size="13"');
    b += `<rect x="194" y="236" width="14" height="11" fill="${BLUE}" opacity=".3"/>` + T(214, 246, 'fanned hand', INK, 'font-size="13"');
    const cs = [['9', 's'], ['6', 'h'], ['K', 'c'], ['4', 'd'], ['8', 'h']];
    let col1 = '';
    cs.forEach(([r, k], i) => { col1 += at(0, i * 20, 0.62, compactFace(k, r, i === cs.length - 1)); });
    b += `<g transform="translate(50 270)">${col1}</g>` + T(36, 462, 'column: top strip', SOFT, f);
    let fan = '';
    ['Q', '3', '10', 'A'].forEach((r, i, a) => { fan += at(i * 26, 0, 0.62, compactFace(['s', 'd', 'h', 'c'][i], r, i === a.length - 1)); });
    b += `<g transform="translate(230 270)">${fan}</g>` + T(222, 462, 'fan: left edge', SOFT, f);
    return wrap('0 0 400 476', b, 'Compact playing card face with labelled parts, a solitaire column and a fanned hand');
  },

  sound() {
    let b = `<rect width="400" height="520" rx="14" fill="${PAPER}"/>`;
    const box = (x, y, w, h, l1, l2, fill = WHITE) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${NAVY}" stroke-width="2"/>` + T(x + w / 2, y + 22, l1, NAVY, 'font-size="14" font-weight="700" text-anchor="middle"') + (l2 ? T(x + w / 2, y + 40, l2, SOFT, 'font-size="12" text-anchor="middle"') : '');
    const down = (x, y1, y2) => `<path d="M${x} ${y1} V${y2 - 6}" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 5} ${y2 - 8} L${x} ${y2} L${x + 5} ${y2 - 8}" fill="${NAVY}"/>`;
    b += box(16, 14, 170, 50, 'Noise buffer', '0.5 s, random start') + box(214, 14, 170, 50, 'Band-pass', 'filter') + `<path d="M186 39 H214" stroke="${NAVY}" stroke-width="2"/>`;
    b += box(16, 84, 170, 50, 'Oscillator', 'sine or triangle');
    b += box(110, 166, 180, 50, 'Gain envelope', '4 ms attack, decay');
    b += `<path d="M101 134 V150 H150 V166" stroke="${NAVY}" stroke-width="2" fill="none"/><path d="M299 64 V150 H250 V166" stroke="${NAVY}" stroke-width="2" fill="none"/>`;
    b += box(110, 244, 180, 50, 'Repeat gain', 'x 0.82 each') + down(200, 216, 244);
    b += box(30, 322, 150, 44, 'Master', '0.5') + box(220, 322, 150, 44, 'Limiter', '6 : 1');
    b += `<path d="M200 294 V308 H105 V322" stroke="${NAVY}" stroke-width="2" fill="none"/><path d="M180 344 H220" stroke="${NAVY}" stroke-width="2"/>` + T(200, 392, 'out', NAVY, 'font-size="14" font-weight="700" text-anchor="middle"') + `<path d="M295 366 V374 H200 V380" stroke="${NAVY}" stroke-width="2" fill="none"/>`;
    const py = 478;
    b += `<path d="M20 ${py} H190" stroke="${INK}" stroke-width="1.5"/><path d="M20 ${py - 62} V${py}" stroke="${INK}" stroke-width="1.5"/><path d="M20 ${py} L30 ${py - 54} C60 ${py - 30}, 100 ${py - 8}, 190 ${py}" fill="none" stroke="${RED}" stroke-width="2.6"/>`;
    b += T(34, py - 56, 'peak', INK, 'font-size="12"') + T(20, py + 16, 'tone: fast attack, decay', SOFT, 'font-size="12"');
    b += `<path d="M215 ${py} H385" stroke="${INK}" stroke-width="1.5"/><path d="M215 ${py - 62} V${py}" stroke="${INK}" stroke-width="1.5"/><path d="M215 ${py - 8} C270 ${py - 10}, 330 ${py - 26}, 385 ${py - 56}" fill="none" stroke="${BLUE}" stroke-width="2.6"/>`;
    b += T(220, py - 62, '900 to 2600 Hz', INK, 'font-size="12"') + T(215, py + 16, 'noise: filter sweep', SOFT, 'font-size="12"');
    return wrap('0 0 400 500', b, 'Signal chain of one effect and two small plots: a tone envelope and a filter sweep');
  },

  chess() {
    let b = `<rect width="400" height="330" rx="14" fill="${PAPER}"/>`;
    const k = 0.36, x0 = 84, y0 = 56, rh = 28;
    const cum = [24, 76, 162, 312, 502, 832];
    const fills = [NAVY, BLUE, '#3F6FD0', '#6B92E0', '#93AEEA'];
    b += T(14, 28, 'nodes counted left to right', NAVY, 'font-size="14" font-weight="700"');
    b += `<defs><pattern id="hatchn" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#F3D9D6"/><path d="M0 0V8" stroke="${RED}" stroke-width="3"/></pattern></defs>`;
    cum.forEach((c, i) => {
      const y = y0 + i * rh, over = i === 5, w = Math.min(c * k, 300);
      b += T(14, y + 18, `depth ${i + 1}`, over ? RED : NAVY, 'font-size="13" font-weight="700"');
      b += `<rect x="${x0}" y="${y}" width="${w}" height="20" rx="3" fill="${over ? 'url(#hatchn)' : fills[i]}" stroke="${over ? RED : NAVY}" stroke-width="1.4"/>`;
    });
    b += `<path d="M${x0 + 640 * k} ${y0 - 14} V${y0 + 6 * rh}" stroke="${RED}" stroke-width="3"/>` + T(x0 + 640 * k - 6, y0 - 18, 'node budget', RED, 'font-size="13" font-weight="700" text-anchor="end"');
    b += T(x0 + 640 * k + 6, y0 - 18, 'stop', RED, 'font-size="12"');
    b += `<rect x="40" y="248" width="320" height="52" rx="8" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/>` + T(200, 270, 'Reply: best move of depth 5', NAVY, 'font-size="14" font-weight="700" text-anchor="middle"') + T(200, 289, 'the unfinished depth 6 is discarded', SOFT, 'font-size="12" text-anchor="middle"');
    b += `<path d="M200 226 V242" stroke="${NAVY}" stroke-width="2"/><path d="M195 236 L200 244 L205 236" fill="${NAVY}"/>` + T(14, 322, 'No clock: every device searches the same amount.', INK, 'font-size="12.5"');
    return wrap('0 0 400 330', b, 'Iterative deepening under a node budget, with the last unfinished iteration discarded');
  },

  i18n() {
    let b = `<rect width="400" height="330" rx="14" fill="${PAPER}"/>`;
    const x0 = 62, edge = 316;
    const rows = [
      { y: 34, name: 'start', st: 'over', parts: [[56, 'Undo', 'undo'], [52, 'Hint', 'hint'], [52, 'New', 'add'], [64, 'Finish', 'done'], [86, '3 Durchg.', 'add', 11]] },
      { y: 90, name: 'step 1', st: 'over', parts: [[30, '', 'undo'], [30, '', 'hint'], [52, 'New', 'add'], [64, 'Finish', 'done'], [86, '3 Durchg.', 'add', 11]] },
      { y: 146, name: 'step 2', st: 'fit', parts: [[30, '', 'undo'], [30, '', 'hint'], [30, '', 'add'], [30, '', 'done'], [86, '3 Durchg.', 'add', 11]] },
      { y: 202, name: 'step 3', st: 'grey', parts: [[30, '', 'undo'], [30, '', 'hint'], [30, '', 'add'], [30, '', 'done'], [76, '3 Durchg.', null, 11]] },
      { y: 258, name: 'step 4', st: 'grey', parts: [[30, '', 'undo'], [30, '', 'hint'], [30, '', 'add'], [30, '', 'done'], [62, '3 Durchg.', null, 8]] },
    ];
    b += `<path d="M${edge} 14 V300" stroke="${RED}" stroke-width="2.4" stroke-dasharray="6 5"/>` + T(edge - 6, 12, 'screen edge', RED, 'font-size="11" font-weight="700" text-anchor="end"');
    rows.forEach((r) => {
      b += `<g opacity="${r.st === 'grey' ? 0.42 : 1}">` + T(8, r.y + 16, r.name, SOFT, 'font-size="12" font-weight="700"');
      let x = x0;
      r.parts.forEach(([w, label, kind, fs]) => { b += pillN(x, r.y, w, label, kind, fs || 12); x += w + 6; });
      b += '</g>';
      const msg = { over: ['overflows', RED], fit: ['fits: stop', '#0E7C45'], grey: ['if needed', SOFT] }[r.st];
      b += T(8, r.y + 32, msg[0], msg[1], 'font-size="11" font-weight="700"');
    });
    return wrap('0 0 400 330', b, 'Control bar at five fit steps, from full labels to icon-only buttons and a smaller mode label');
  },
};

Object.assign(FIGURES, MORE);
Object.assign(NARROW, MORE_NARROW);
