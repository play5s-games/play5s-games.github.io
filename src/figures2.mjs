// Hand-drawn SVG figures for the seven notes of 27 November 2026. No third-party artwork. Colours are the Play5s palette.
// MORE = wide versions, MORE_NARROW = portrait versions (viewBox 400 wide) shown at 640 px and below.
const INK = '#2A1B0F', NAVY = '#14306E', RED = '#D7261E', YEL = '#FFCE1F', PAPER = '#FFF8E8', WHITE = '#FFFFFF', BLUE = '#1F4FB4', SOFT = '#5A3E26', GREEN = '#0E7C45', RIM = '#D7B88E';
const f1 = (n) => Number(n.toFixed(1));
const T = (x, y, s, fill = INK, extra = '') => `<text x="${x}" y="${y}" fill="${fill}" ${extra}>${s}</text>`;
const wrap = (vb, body, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, system-ui, sans-serif">${body}</svg>`;
const bg = (w, h) => `<rect width="${w}" height="${h}" rx="14" fill="${PAPER}"/>`;
const head = (x2, y2, a, col) => {
  const h = 9;
  return `<path d="M${f1(x2)} ${f1(y2)} L${f1(x2 - h * Math.cos(a - 0.45))} ${f1(y2 - h * Math.sin(a - 0.45))} L${f1(x2 - h * Math.cos(a + 0.45))} ${f1(y2 - h * Math.sin(a + 0.45))}Z" fill="${col}"/>`;
};
// polyline with an arrow head on the last segment
const poly = (pts, col = NAVY) => {
  const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1];
  return `<path d="M${pts.map((p) => p.join(' ')).join(' L')}" stroke="${col}" stroke-width="2" fill="none" stroke-linejoin="round"/>` + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), col);
};
const box = (x, y, w, h, l1, l2, o = {}) => {
  const stroke = o.stroke || NAVY, fill = o.fill || WHITE;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const two = !!l2;
  s += T(x + w / 2, y + (two ? h / 2 - 3 : h / 2 + 5), l1, o.ink || NAVY, `font-size="${o.fs || 15}" font-weight="700" text-anchor="middle"`);
  if (two) s += T(x + w / 2, y + h / 2 + 15, l2, SOFT, `font-size="${o.fs2 || 13}" text-anchor="middle"`);
  return s;
};
const badge = (cx, cy, n, fill = NAVY) => `<circle cx="${cx}" cy="${cy}" r="12" fill="${fill}"/>` + T(cx, cy + 5, n, WHITE, 'font-size="14" font-weight="700" text-anchor="middle"');
const panel = (x, y, w, h, title) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${WHITE}" stroke="${RIM}" stroke-width="2"/>` + T(x + 16, y + 28, title, NAVY, 'font-size="16" font-weight="700"');
const row = (x, y, n, text, fs = 14.5) => badge(x + 12, y, n) + T(x + 34, y + 5, text, INK, `font-size="${fs}"`);

// roll hits for a lone checker k points away, nothing blocked (same rules as bot.ts: direct die, then sums and double multiples)
const hits = (k) => {
  const out = [];
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
    const hit = (k <= 6 && (a === k || b === k)) || (a === b ? k % a === 0 && k / a <= 4 : k === a + b);
    out.push(hit);
  }
  return out;
};
const rollGrid = (x0, y0, k, cs, fs) => {
  const h = hits(k);
  let s = '';
  for (let i = 0; i < 6; i++) {
    s += T(x0 - 8, y0 + i * cs + cs / 2 + 5, String(i + 1), SOFT, `font-size="${fs}" font-weight="700" text-anchor="end"`);
    s += T(x0 + i * cs + cs / 2, y0 - 8, String(i + 1), SOFT, `font-size="${fs}" font-weight="700" text-anchor="middle"`);
  }
  for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) {
    const on = h[a * 6 + b];
    s += `<rect x="${x0 + b * cs}" y="${y0 + a * cs}" width="${cs}" height="${cs}" fill="${on ? YEL : WHITE}" stroke="${NAVY}" stroke-width="1.2"/>`;
  }
  return s;
};
const count = (k) => hits(k).filter(Boolean).length;

export const MORE = {
  // ---------------------------------------------------------------- drag
  drag() {
    let b = bg(760, 410);
    b += box(16, 20, 210, 60, 'pointerdown', 'pick up the card and its run') + box(275, 20, 210, 60, 'Capture the pointer', 'touch-action: none') + box(534, 20, 210, 60, 'Moved 6 px or more?', 'checked on every move', { stroke: RED });
    b += poly([[226, 50], [275, 50]]) + poly([[485, 50], [534, 50]]);
    b += `<path d="M639 80 V122" stroke="${NAVY}" stroke-width="2" fill="none"/>`;
    b += poly([[639, 122], [166, 122], [166, 168]]) + T(180, 114, 'no: a tap', RED, 'font-size="14" font-weight="700"');
    b += poly([[639, 122], [639, 168]]) + T(650, 148, 'yes: a drag', RED, 'font-size="14" font-weight="700"');
    b += box(16, 168, 300, 62, 'pointerup: best place', 'the same helper as a tap on a card');
    b += box(489, 168, 300 - 45, 62, 'Card follows the pointer', 'transform = base + offset');
    b += poly([[639, 230], [639, 262]]) + box(489, 262, 255, 62, 'pointerup: nearest slot', 'centre within 1.3 card widths');
    b += box(400, 352, 165, 44, 'Legal: card lands', null, { stroke: GREEN, ink: GREEN }) + box(590, 352, 154, 44, 'Else: slides back', null, { stroke: RED, ink: RED });
    b += poly([[580, 324], [490, 352]], GREEN) + poly([[680, 324], [667, 352]], RED);
    return wrap('0 0 760 410', b, 'Flow chart of a card press: pointerdown and pointer capture, then a check for 6 pixels of movement that splits into a tap and a drag, the drag ending in a nearest-slot drop that either lands or slides back');
  },

  // ---------------------------------------------------------------- tap
  tap() {
    let b = bg(760, 380);
    b += panel(16, 16, 356, 180, 'Klondike: a tap tries');
    b += row(32, 66, '1', 'a foundation, for a single card') + row(32, 100, '2', 'the first column that accepts it') + T(66, 128, '(empty columns come last)', SOFT, 'font-size="13"');
    b += T(32, 172, 'no place: the card shakes, refusal sound', RED, 'font-size="14" font-weight="700"');
    b += panel(388, 16, 356, 180, 'FreeCell: a tap tries');
    b += row(404, 62, '1', 'a foundation, for a single card') + row(404, 90, '2', 'a column it builds on') + row(404, 118, '3', 'a free cell (single card, not alone)') + row(404, 146, '4', 'an empty column (not alone)');
    b += T(404, 180, 'no place: shake and refusal sound', RED, 'font-size="14" font-weight="700"');
    b += panel(16, 212, 728, 152, 'Finish shows only when the deal cannot be lost');
    [['Klondike', 'stock and waste empty,', 'every column face up'], ['Yukon', 'no face-down cards,', 'columns in falling rank'], ['FreeCell', 'foundation moves alone', 'would win (simulated)']].forEach(([t, l1, l2], i) => {
      const x = 32 + i * 236;
      b += `<rect x="${x}" y="246" width="222" height="82" rx="9" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/>` + T(x + 111, 272, t, NAVY, 'font-size="15" font-weight="700" text-anchor="middle"') + T(x + 111, 296, l1, INK, 'font-size="13.5" text-anchor="middle"') + T(x + 111, 314, l2, INK, 'font-size="13.5" text-anchor="middle"');
    });
    b += T(32, 352, 'Then Finish plays one card every 90 ms through the normal move path.', SOFT, 'font-size="13.5"');
    return wrap('0 0 760 380', b, 'Three panels: the Klondike tap ladder of foundation then column, the FreeCell ladder of foundation, column, free cell and empty column, and the conditions that make the Finish button appear');
  },

  // ---------------------------------------------------------------- hint
  hint() {
    let b = bg(760, 390);
    b += panel(16, 16, 330, 360, 'Klondike Hint looks for');
    b += row(32, 70, '1', 'a card that fits a foundation') + row(32, 118, '2', 'a whole face-up run onto a column') + T(66, 142, '(uncovers a card or a column)', SOFT, 'font-size="13"');
    b += row(32, 190, '3', 'the waste card onto a column') + row(32, 238, '4', 'turn the stock') + row(32, 286, '5', 'nothing: no useful move');
    b += T(32, 340, 'the first rung that fits wins', SOFT, 'font-size="14"');
    b += panel(376, 16, 368, 360, 'Is the deal stuck?');
    b += box(430, 56, 200, 50, 'Hint on a copy', null) + poly([[530, 106], [530, 134]]);
    b += box(430, 134, 200, 50, 'A real move?', null, { stroke: RED }) + box(662, 134, 76, 50, 'not stuck', null, { stroke: GREEN, ink: GREEN, fs: 13 }) + poly([[630, 159], [662, 159]], GREEN) + T(636, 152, 'yes', GREEN, 'font-size="12" font-weight="700"');
    b += poly([[530, 184], [530, 222]]) + T(540, 206, 'no', RED, 'font-size="12" font-weight="700"');
    b += box(430, 222, 200, 50, 'Turn the stock', 'on the copy only');
    b += poly([[430, 247], [400, 247], [400, 81], [430, 81]]);
    b += poly([[530, 272], [530, 304]]) + box(430, 304, 200, 50, 'No card to turn', 'stuck', { stroke: RED, ink: RED });
    return wrap('0 0 760 390', b, 'Two panels: the ordered list of moves Klondike Hint tries, from foundation moves down to turning the stock, and the loop that tests a copy of the deal through every stock turn before saying no useful move is left');
  },

  // ---------------------------------------------------------------- mines
  mines() {
    let b = bg(760, 320);
    const cs = 56, x0 = 40, xs = (i) => x0 + i * 72;
    const nums = [[1, '1'], [2, '2'], [3, '1']];
    b += T(x0, 34, 'Three opened numbers above five closed cells', NAVY, 'font-size="15" font-weight="700"');
    nums.forEach(([i, n]) => { b += `<rect x="${xs(i)}" y="52" width="${cs}" height="${cs}" rx="6" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/>` + T(xs(i) + cs / 2, 52 + 38, n, n === '1' ? BLUE : GREEN, 'font-size="30" font-weight="700" text-anchor="middle"'); });
    const res = ['safe', 'mine', 'safe', 'mine', 'safe'];
    for (let i = 0; i < 5; i++) {
      b += `<rect x="${xs(i)}" y="128" width="${cs}" height="${cs}" rx="6" fill="#9FB4DD" stroke="${NAVY}" stroke-width="2"/>` + T(xs(i) + cs / 2, 128 + 34, `x${i + 1}`, NAVY, 'font-size="17" font-weight="700" text-anchor="middle"');
      const m = res[i] === 'mine';
      b += `<rect x="${xs(i)}" y="208" width="${cs}" height="34" rx="8" fill="${m ? RED : GREEN}"/>` + T(xs(i) + cs / 2, 231, res[i], WHITE, 'font-size="15" font-weight="700" text-anchor="middle"');
    }
    const ex = 436, ey = 70, g = 30;
    ['1 :  x1 + x2 + x3 = 1', '2 :  x2 + x3 + x4 = 2', '1 :  x3 + x4 + x5 = 1'].forEach((t, i) => { b += T(ex, ey + i * g, t, INK, 'font-size="16" font-family="ui-monospace, Menlo, monospace"'); });
    b += T(ex, ey + 3 * g + 6, '2 minus 1 (left):  x4 - x1 = 1', NAVY, 'font-size="16" font-weight="700" font-family="ui-monospace, Menlo, monospace"');
    b += T(ex, ey + 4 * g + 6, 'so x4 mine, x1 safe', RED, 'font-size="15" font-weight="700"');
    b += T(ex, ey + 5 * g + 12, '2 minus 1 (right):  x2 - x5 = 1', NAVY, 'font-size="16" font-weight="700" font-family="ui-monospace, Menlo, monospace"');
    b += T(ex, ey + 6 * g + 12, 'so x2 mine, x5 safe, then x3 safe', RED, 'font-size="15" font-weight="700"');
    b += T(x0, 282, 'Closed cell x1 to x5; each number counts the mines in the three cells under it.', SOFT, 'font-size="13.5"');
    return wrap('0 0 760 320', b, 'A row of three revealed numbers 1, 2 and 1 above five closed cells, with the subtraction that shows cells two and four are mines and cells one, three and five are safe');
  },

  // ---------------------------------------------------------------- sudoku
  sudoku() {
    const tech = [['Full house', 4, 1], ['Naked single', 8, 1], ['Hidden single', 14, 1], ['Pointing', 50, 2], ['Box-line reduction', 55, 2], ['Naked pair', 70, 3], ['Hidden pair', 90, 3], ['Naked triple', 110, 4], ['Hidden triple', 130, 4], ['X-Wing', 180, 4], ['XY-Wing', 220, 5], ['Swordfish', 260, 5], ['Forcing chain', 500, 6]];
    const tierCol = ['', '#2E8B57', '#7BA33A', '#C9A227', '#E07B1F', '#D7261E', '#8E1B3A'];
    let b = bg(760, 436);
    b += T(16, 28, 'Techniques the grader may need, bar length = weight', NAVY, 'font-size="15" font-weight="700"');
    const y0 = 48, rh = 26, bx = 190, scale = 360 / 500;
    tech.forEach(([n, w, t], i) => {
      const y = y0 + i * rh;
      b += T(16, y + 17, n, INK, 'font-size="14.5"') + `<rect x="${bx}" y="${y + 3}" width="${Math.max(3, f1(w * scale))}" height="18" rx="3" fill="${tierCol[t]}"/>` + T(bx + Math.max(3, w * scale) + 6, y + 17, String(w), SOFT, 'font-size="13" font-weight="700"') + T(150, y + 17, `T${t}`, SOFT, 'font-size="12" font-weight="700"');
    });
    const lv = [['Easy', 0, 2], ['Medium', 3, 4], ['Hard', 5, 6], ['Expert', 7, 11], ['Evil', 12, 12]];
    lv.forEach(([n, a, z], i) => {
      const ya = y0 + a * rh + 2, yz = y0 + (z + 1) * rh - 2;
      b += `<path d="M640 ${ya} V${yz}" stroke="${tierCol[[1, 2, 3, 4, 6][i]]}" stroke-width="5" stroke-linecap="round"/>` + T(654, (ya + yz) / 2 + 5, n, NAVY, 'font-size="16" font-weight="700"');
    });
    b += T(16, y0 + 13 * rh + 20, 'A puzzle takes the level of the hardest tier it needs. A clue is dug out only while exactly one solution remains.', SOFT, 'font-size="13.5"');
    return wrap('0 0 760 436', b, 'A ladder of thirteen Sudoku techniques with weights from 4 to 500, grouped into tiers one to six, and the five levels easy, medium, hard, expert and evil that each tier range maps to');
  },

  // ---------------------------------------------------------------- nonogram
  nonogram() {
    let b = bg(760, 340);
    const cs = 44, x0 = 150;
    const place = [[0, 1, 2, 4, 5], [0, 1, 2, 5, 6], [1, 2, 3, 5, 6]];
    b += T(16, 30, 'Clue 3 2 on a line of seven cells: every legal placement', NAVY, 'font-size="15" font-weight="700"');
    for (let i = 0; i < 7; i++) b += T(x0 + i * cs + cs / 2, 58, String(i + 1), SOFT, 'font-size="13" font-weight="700" text-anchor="middle"');
    const line = (y, set, solid) => {
      let s = '';
      for (let i = 0; i < 7; i++) {
        const on = set.includes(i);
        s += `<rect x="${x0 + i * cs}" y="${y}" width="${cs - 4}" height="${cs - 4}" rx="5" fill="${on ? (solid || NAVY) : WHITE}" stroke="${NAVY}" stroke-width="1.6"/>`;
      }
      return s;
    };
    place.forEach((p, i) => { b += T(16, 70 + i * 52 + 26, `placement ${'ABC'[i]}`, INK, 'font-size="15"') + line(70 + i * 52, p); });
    b += `<path d="M${x0} 236 H${x0 + 7 * cs - 4}" stroke="${RED}" stroke-width="2" stroke-dasharray="6 5"/>`;
    b += T(16, 268 + 26 - 4, 'certain', RED, 'font-size="15" font-weight="700"');
    for (let i = 0; i < 7; i++) {
      const sure = [1, 2, 5].includes(i);
      b += `<rect x="${x0 + i * cs}" y="256" width="${cs - 4}" height="${cs - 4}" rx="5" fill="${sure ? RED : PAPER}" stroke="${sure ? RED : NAVY}" stroke-width="1.6" ${sure ? '' : 'stroke-dasharray="4 3"'}/>` + (sure ? '' : T(x0 + i * cs + (cs - 4) / 2, 256 + 28, '?', SOFT, 'font-size="20" font-weight="700" text-anchor="middle"'));
    }
    b += T(x0 + 7 * cs + 12, 140, 'Filled in all', SOFT, 'font-size="14"') + T(x0 + 7 * cs + 12, 160, 'three: 2, 3, 6', SOFT, 'font-size="14"');
    b += T(16, 326, 'The solver keeps, for every cell, whether it can be blank, filled, or both.', SOFT, 'font-size="13.5"');
    return wrap('0 0 760 340', b, 'A line of seven cells with the clue 3 2, three valid placements stacked above a result row in which only cells two, three and six are certainly filled');
  },

  // ---------------------------------------------------------------- backgammon
  backgammon() {
    let b = bg(760, 330);
    const cs = 32;
    b += T(40, 34, `A lone checker 6 points away: ${count(6)} of 36 rolls`, NAVY, 'font-size="15" font-weight="700"') + rollGrid(60, 80, 6, cs, 13);
    b += T(430, 34, `A lone checker 8 points away: ${count(8)} of 36 rolls`, NAVY, 'font-size="15" font-weight="700"') + rollGrid(450, 80, 8, cs, 13);
    b += T(60, 296, 'Rows: first die. Columns: second die.', SOFT, 'font-size="13.5"');
    b += `<rect x="450" y="282" width="16" height="16" fill="${YEL}" stroke="${NAVY}" stroke-width="1.2"/>` + T(474, 295, 'a roll that hits (no blocked points)', SOFT, 'font-size="13.5"');
    return wrap('0 0 760 330', b, 'Two six by six grids of dice rolls with the rolls that hit a lone checker shaded: 17 of 36 rolls for a checker six points away and 6 of 36 for one eight points away');
  },
};

const NARROW_H = (w, h) => bg(w, h);
export const MORE_NARROW = {
  drag() {
    let b = NARROW_H(400, 540);
    b += box(60, 14, 280, 50, 'pointerdown', 'pick up the card and its run') + poly([[200, 64], [200, 82]]);
    b += box(60, 82, 280, 50, 'Capture the pointer', 'touch-action: none') + poly([[200, 132], [200, 150]]);
    b += box(60, 150, 280, 50, 'Moved 6 px or more?', 'checked on every move', { stroke: RED });
    b += poly([[130, 200], [130, 238]]) + T(20, 224, 'no: a tap', RED, 'font-size="13" font-weight="700"');
    b += poly([[270, 200], [270, 238]]) + T(284, 224, 'yes: a drag', RED, 'font-size="13" font-weight="700"');
    b += box(14, 238, 180, 62, 'Best place', 'same helper as a tap', { fs: 14, fs2: 12 }) + box(206, 238, 180, 62, 'Card follows', 'transform = base + offset', { fs: 14, fs2: 12 });
    b += poly([[296, 300], [296, 326]]) + box(206, 326, 180, 62, 'On release: nearest slot', 'within 1.3 card widths', { fs: 14, fs2: 12 });
    b += box(14, 438, 180, 44, 'Legal: card lands', null, { stroke: GREEN, ink: GREEN, fs: 14 }) + box(206, 438, 180, 44, 'Else: slides back', null, { stroke: RED, ink: RED, fs: 14 });
    b += poly([[270, 388], [110, 438]], GREEN) + poly([[320, 388], [310, 438]], RED);
    b += T(14, 516, 'Under 6 px of travel the press stays a tap.', SOFT, 'font-size="13"');
    return wrap('0 0 400 540', b, 'Flow chart of a card press: pointerdown and pointer capture, then a check for 6 pixels of movement that splits into a tap and a drag, the drag ending in a nearest-slot drop that either lands or slides back');
  },

  tap() {
    let b = NARROW_H(400, 676);
    b += panel(14, 14, 372, 150, 'Klondike: a tap tries');
    b += row(28, 62, '1', 'a foundation, for a single card') + row(28, 92, '2', 'the first column that accepts it', 14) + T(28, 128, 'no place: shake and refusal sound', RED, 'font-size="13.5" font-weight="700"');
    b += panel(14, 178, 372, 200, 'FreeCell: a tap tries');
    b += row(28, 226, '1', 'a foundation, for a single card') + row(28, 256, '2', 'a column it builds on') + row(28, 286, '3', 'a free cell (single card, not alone)', 13.5) + row(28, 316, '4', 'an empty column (not alone)') + T(28, 358, 'no place: shake and refusal sound', RED, 'font-size="13.5" font-weight="700"');
    b += panel(14, 392, 372, 268, 'Finish shows only when the deal cannot be lost');
    [['Klondike', 'stock and waste empty,', 'every column face up'], ['Yukon', 'no face-down cards,', 'columns in falling rank'], ['FreeCell', 'foundation moves alone', 'would win (simulated)']].forEach(([t, l1, l2], i) => {
      const y = 440 + i * 66;
      b += `<rect x="28" y="${y}" width="344" height="56" rx="9" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/>` + T(42, y + 22, t, NAVY, 'font-size="15" font-weight="700"') + T(42, y + 42, `${l1} ${l2}`, INK, 'font-size="12.5"');
    });
    b += T(28, 648, 'Then one card every 90 ms.', SOFT, 'font-size="13"');
    return wrap('0 0 400 676', b, 'Three panels: the Klondike tap ladder of foundation then column, the FreeCell ladder of foundation, column, free cell and empty column, and the conditions that make the Finish button appear');
  },

  hint() {
    let b = NARROW_H(400, 700);
    b += panel(14, 14, 372, 268, 'Klondike Hint looks for');
    b += row(28, 62, '1', 'a card that fits a foundation') + row(28, 98, '2', 'a whole face-up run onto a column') + row(28, 134, '3', 'the waste card onto a column') + row(28, 170, '4', 'turn the stock') + row(28, 206, '5', 'nothing: no useful move') + T(28, 250, 'the first rung that fits wins', SOFT, 'font-size="13.5"');
    b += panel(14, 296, 372, 392, 'Is the deal stuck?');
    b += box(80, 338, 240, 46, 'Hint on a copy', null) + poly([[200, 384], [200, 404]]);
    b += box(80, 404, 240, 46, 'A real move?', null, { stroke: RED }) + poly([[200, 450], [200, 480]]) + T(210, 470, 'no', RED, 'font-size="12" font-weight="700"');
    b += box(80, 480, 240, 46, 'Turn the stock', 'on the copy only', { fs2: 12 });
    b += poly([[80, 503], [38, 503], [38, 361], [80, 361]]);
    b += poly([[200, 526], [200, 560]]) + box(80, 560, 240, 46, 'No card to turn: stuck', null, { stroke: RED, ink: RED, fs: 14 });
    b += poly([[320, 427], [346, 427]], GREEN) + T(322, 418, 'yes', GREEN, 'font-size="12" font-weight="700"') + T(334, 450, 'not', GREEN, 'font-size="11" font-weight="700"') + T(334, 463, 'stuck', GREEN, 'font-size="11" font-weight="700"');
    return wrap('0 0 400 700', b, 'Two panels: the ordered list of moves Klondike Hint tries, from foundation moves down to turning the stock, and the loop that tests a copy of the deal through every stock turn before saying no useful move is left');
  },

  mines() {
    let b = NARROW_H(400, 560);
    const cs = 52, x0 = 22, xs = (i) => x0 + i * 72;
    b += T(16, 28, 'Three numbers above five closed cells', NAVY, 'font-size="14" font-weight="700"');
    [[1, '1'], [2, '2'], [3, '1']].forEach(([i, n]) => { b += `<rect x="${xs(i)}" y="44" width="${cs}" height="${cs}" rx="6" fill="${WHITE}" stroke="${NAVY}" stroke-width="2"/>` + T(xs(i) + cs / 2, 44 + 36, n, n === '1' ? BLUE : GREEN, 'font-size="28" font-weight="700" text-anchor="middle"'); });
    const res = ['safe', 'mine', 'safe', 'mine', 'safe'];
    for (let i = 0; i < 5; i++) {
      b += `<rect x="${xs(i)}" y="110" width="${cs}" height="${cs}" rx="6" fill="#9FB4DD" stroke="${NAVY}" stroke-width="2"/>` + T(xs(i) + cs / 2, 110 + 32, `x${i + 1}`, NAVY, 'font-size="16" font-weight="700" text-anchor="middle"');
      const m = res[i] === 'mine';
      b += `<rect x="${xs(i)}" y="176" width="${cs}" height="30" rx="8" fill="${m ? RED : GREEN}"/>` + T(xs(i) + cs / 2, 197, res[i], WHITE, 'font-size="14" font-weight="700" text-anchor="middle"');
    }
    const mono = 'font-size="14.5" font-family="ui-monospace, Menlo, monospace"';
    ['1 :  x1 + x2 + x3 = 1', '2 :  x2 + x3 + x4 = 2', '1 :  x3 + x4 + x5 = 1'].forEach((t, i) => { b += T(22, 252 + i * 26, t, INK, mono); });
    b += T(22, 342, '2 minus 1 :  x4 - x1 = 1', NAVY, `${mono} font-weight="700"`) + T(22, 366, 'so x4 mine, x1 safe', RED, 'font-size="14" font-weight="700"');
    b += T(22, 400, '2 minus 1 (other side) :', NAVY, `${mono} font-weight="700"`) + T(22, 424, 'x2 - x5 = 1', NAVY, `${mono} font-weight="700"`) + T(22, 448, 'so x2 mine, x5 safe, then x3 safe', RED, 'font-size="14" font-weight="700"');
    b += T(16, 500, 'Each number counts the mines in the', SOFT, 'font-size="13"') + T(16, 518, 'three closed cells under it.', SOFT, 'font-size="13"');
    return wrap('0 0 400 540', b, 'A row of three revealed numbers 1, 2 and 1 above five closed cells, with the subtraction that shows cells two and four are mines and cells one, three and five are safe');
  },

  sudoku() {
    const tech = [['Full house', 4, 1], ['Naked single', 8, 1], ['Hidden single', 14, 1], ['Pointing', 50, 2], ['Box-line', 55, 2], ['Naked pair', 70, 3], ['Hidden pair', 90, 3], ['Naked triple', 110, 4], ['Hidden triple', 130, 4], ['X-Wing', 180, 4], ['XY-Wing', 220, 5], ['Swordfish', 260, 5], ['Forcing chain', 500, 6]];
    const tierCol = ['', '#2E8B57', '#7BA33A', '#C9A227', '#E07B1F', '#D7261E', '#8E1B3A'];
    let b = NARROW_H(400, 450);
    b += T(14, 26, 'Techniques and weights', NAVY, 'font-size="14" font-weight="700"');
    const y0 = 40, rh = 26, bx = 118, scale = 150 / 500;
    tech.forEach(([n, w, t], i) => {
      const y = y0 + i * rh;
      b += T(14, y + 17, n, INK, 'font-size="13"') + `<rect x="${bx}" y="${y + 3}" width="${Math.max(3, f1(w * scale))}" height="18" rx="3" fill="${tierCol[t]}"/>` + T(bx + Math.max(3, w * scale) + 5, y + 17, String(w), SOFT, 'font-size="12" font-weight="700"');
    });
    [['Easy', 0, 2, 1], ['Medium', 3, 4, 2], ['Hard', 5, 6, 3], ['Expert', 7, 11, 4], ['Evil', 12, 12, 6]].forEach(([n, a, z, tc]) => {
      const ya = y0 + a * rh + 2, yz = y0 + (z + 1) * rh - 2;
      b += `<path d="M300 ${ya} V${yz}" stroke="${tierCol[tc]}" stroke-width="5" stroke-linecap="round"/>` + T(312, (ya + yz) / 2 + 5, n, NAVY, 'font-size="14" font-weight="700"');
    });
    b += T(14, y0 + 13 * rh + 24, 'The hardest tier a puzzle needs sets its level.', SOFT, 'font-size="12.5"') + T(14, y0 + 13 * rh + 42, 'A clue is dug out only while one solution remains.', SOFT, 'font-size="12.5"');
    return wrap('0 0 400 450', b, 'A ladder of thirteen Sudoku techniques with weights from 4 to 500, grouped into tiers one to six, and the five levels easy, medium, hard, expert and evil that each tier range maps to');
  },

  nonogram() {
    let b = NARROW_H(400, 400);
    const cs = 42, x0 = 56;
    const place = [[0, 1, 2, 4, 5], [0, 1, 2, 5, 6], [1, 2, 3, 5, 6]];
    b += T(14, 28, 'Clue 3 2 on seven cells', NAVY, 'font-size="14" font-weight="700"');
    for (let i = 0; i < 7; i++) b += T(x0 + i * cs + (cs - 4) / 2, 56, String(i + 1), SOFT, 'font-size="12" font-weight="700" text-anchor="middle"');
    const line = (y, set) => [...Array(7).keys()].map((i) => `<rect x="${x0 + i * cs}" y="${y}" width="${cs - 4}" height="${cs - 4}" rx="5" fill="${set.includes(i) ? NAVY : WHITE}" stroke="${NAVY}" stroke-width="1.6"/>`).join('');
    place.forEach((p, i) => { b += T(18, 68 + i * 50 + 25, 'ABC'[i], INK, 'font-size="16" font-weight="700"') + line(68, p).replace(/y="68"/g, `y="${68 + i * 50}"`); });
    b += `<path d="M${x0} 232 H${x0 + 7 * cs - 4}" stroke="${RED}" stroke-width="2" stroke-dasharray="6 5"/>`;
    for (let i = 0; i < 7; i++) {
      const sure = [1, 2, 5].includes(i);
      b += `<rect x="${x0 + i * cs}" y="248" width="${cs - 4}" height="${cs - 4}" rx="5" fill="${sure ? RED : PAPER}" stroke="${sure ? RED : NAVY}" stroke-width="1.6" ${sure ? '' : 'stroke-dasharray="4 3"'}/>` + (sure ? '' : T(x0 + i * cs + (cs - 4) / 2, 248 + 27, '?', SOFT, 'font-size="19" font-weight="700" text-anchor="middle"'));
    }
    b += T(4, 248 + 24, 'certain', RED, 'font-size="11" font-weight="700"');
    b += T(14, 330, 'Cells 2, 3 and 6 are filled in all three', SOFT, 'font-size="13"') + T(14, 350, 'placements, so they are certain.', SOFT, 'font-size="13"') + T(14, 376, 'A, B, C: the legal placements.', SOFT, 'font-size="13"');
    return wrap('0 0 400 400', b, 'A line of seven cells with the clue 3 2, three valid placements stacked above a result row in which only cells two, three and six are certainly filled');
  },

  backgammon() {
    let b = NARROW_H(400, 560);
    const cs = 32;
    b += T(200, 32, `A lone checker 6 points away: ${count(6)} of 36 rolls`, NAVY, 'font-size="14" font-weight="700" text-anchor="middle"') + rollGrid(104, 62, 6, cs, 13);
    b += T(200, 292, `A lone checker 8 points away: ${count(8)} of 36 rolls`, NAVY, 'font-size="14" font-weight="700" text-anchor="middle"') + rollGrid(104, 322, 8, cs, 13);
    b += `<rect x="14" y="532" width="14" height="14" fill="${YEL}" stroke="${NAVY}" stroke-width="1.2"/>` + T(36, 544, 'a roll that hits. Rows: first die. Columns: second die.', SOFT, 'font-size="12"');
    return wrap('0 0 400 560', b, 'Two six by six grids of dice rolls with the rolls that hit a lone checker shaded: 17 of 36 rolls for a checker six points away and 6 of 36 for one eight points away');
  },
};
