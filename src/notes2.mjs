// Seven more developer notes (27 November 2026). Same shape as NOTES in content.mjs; content.mjs appends them to NOTES.

const MAIN = 'https://play5s.com';
const A = (path, text) => `<a href="${MAIN}${path}">${text}</a>`;
const ext = (url, text) => `<a href="${url}" rel="noopener">${text}</a>`;
const N = (slug, text) => `<a href="/notes/${slug}/">${text}</a>`;
const G = (page, text) => `<a href="https://play5s-guide.pages.dev/${page}/" rel="noopener">${text}</a>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const code = (s) => `<pre><code>${esc(s.trim())}</code></pre>`;

export const MORE_NOTES = [
  // ------------------------------------------------------------ 5 drag
  {
    slug: 'drag-and-drop-cards-pointer-events',
    short: 'Dragging cards',
    title: 'Dragging Cards With Pointer Events: Touch, Mouse and Keys',
    h1: 'Dragging Cards With Pointer Events: Touch, Mouse and Keys',
    meta: 'How a Play5s solitaire card follows a finger: Pointer Events, pointer capture, a 6 pixel tap threshold, nearest-slot drops and a keyboard path.',
    blurb: 'One set of handlers for finger, pen and mouse, a drop rule that ignores the fingertip, and the keys that replace dragging.',
    figure: 'drag',
    figureAlt: 'Flow chart of a card press: pointerdown and pointer capture, then a check for 6 pixels of movement that splits into a tap and a drag, the drag ending in a nearest-slot drop that either lands or slides back',
    caption: 'One press, two outcomes. Under 6 pixels of travel the press is a tap and the card goes to its best place. Past it, the card follows the pointer and the release picks the nearest legal slot or sends the card home.',
    lede: `<strong>Play5s moves a solitaire card with Pointer Events: one set of handlers serves a finger, a pen and a mouse, and a press that travels less than 6 pixels counts as a tap, not a drag.</strong> The pressed card keeps the pointer through capture, follows it with a CSS transform, and on release lands in the nearest column or foundation within 1.3 card widths when the move is legal. Otherwise it slides back. A keyboard path built on the same rules covers players who cannot drag.`,
    scope: 'This note follows the Klondike table. On 27 November 2026, 41 game scripts in the Play5s code register pointer handlers, and several of them use the same pattern.',
    sections: [
      {
        id: 'one-api', h2: 'Why use Pointer Events instead of touch and mouse handlers?',
        html: `
<p>A card game that listens for mouse events and touch events separately has to guess which one produced a press, and browsers add emulated mouse events after a touch. MDN describes ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events', 'Pointer Events')} as one model for input from a mouse, a pen or a finger, with a <code>pointerType</code> property for the few places where the difference matters. The Klondike table never needs to ask which device it is: the same four handlers run for all three.</p>
<p>The handlers sit on the board element, not on each card. There are 52 cards and four listeners: <code>pointerdown</code>, <code>pointermove</code>, <code>pointerup</code> and <code>pointercancel</code>. A press is traced back to its card with <code>closest('.kl-card')</code>, and the card only takes part if it carries a <code>data-where</code> attribute, which the renderer sets on face-up cards that can move. The engine then answers the real question, which cards would travel with this one: <code>pickUp</code> returns the pressed card and every card below it in its column, and an empty list for a face-down card.</p>
${code(`board.addEventListener('pointerdown', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('.kl-card');
  if (!el || !el.dataset.where) return;
  const w = JSON.parse(el.dataset.where) as Where;
  const cards = pickUp(state, w);
  if (!cards.length) return;
  e.preventDefault();
  drag = { w, cards, x0: e.clientX, y0: e.clientY, moved: false, el, base: cards.map(posOf) };
  el.setPointerCapture(e.pointerId);
});`)}
<p>That is <code>src/games/klondike/ui.ts</code>, lines 452 to 461. Nothing is stored on the card elements except the position they already have.</p>`,
      },
      {
        id: 'capture', h2: 'What do pointer capture and touch-action do on a phone?',
        html: `
<p>The last line of the handler is the one that makes touch play work. ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture', '<code>setPointerCapture</code>')} routes every later event of that pointer to the element that called it, even after the finger leaves the element's box. A card follows the finger one frame late, so a quick flick would otherwise end with the finger over a neighbour, and the release would arrive at the wrong target.</p>
<p>Capture does not stop the browser from scrolling the page, and a scroll takes the pointer away. The cards that can move therefore carry one CSS rule, in <code>src/styles/global.css</code> line 780:</p>
${code(`.kl-card.is-up[role="button"] { cursor: grab; touch-action: none; }`)}
<p>MDN's ${ext('https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action', '<code>touch-action</code>')} page explains that the property tells the browser which touch gestures it may handle itself. With <code>none</code>, a press on a movable card never starts a pan or a zoom, so the page does not scroll under the player's thumb. The felt and the face-down cards keep the default, so a swipe that starts there still scrolls the page on a short phone. The board also sets <code>user-select: none</code> and a transparent tap highlight, so a long press neither selects text nor flashes a grey box.</p>
<p>If the browser takes the gesture anyway, as it can for a system swipe, it fires ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Element/pointercancel_event', '<code>pointercancel</code>')}. The handler drops the drag state and calls <code>render()</code>, which lays every card out again from the game state. No half-moved transform survives, because the layout never trusted it.</p>`,
      },
      {
        id: 'threshold', h2: 'How does a tap tell itself apart from a drag?',
        html: `
<p>A finger is never perfectly still between touching and lifting, so a tap needs some slack. The drag object carries a <code>moved</code> flag, and the move handler ignores everything until the pointer is 6 pixels from where it started:</p>
${code(`const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
if (!drag.moved && Math.hypot(dx, dy) < 6) return;
if (!drag.moved) sfx('lift');
drag.moved = true;`)}
<p>The first real movement plays the soft lift sound described in ${N('game-sound-without-audio-files', 'the note on game sound')}. On release the flag decides what happened. A press that never moved is a tap, and the card is sent to its best place, which the next note, ${N('solitaire-tap-to-move-and-finish-button', 'One tap, best place')}, covers. A press that moved is a drag, and the drop logic below takes over.</p>
<p>Committing the move on release, not on press, matches the idea behind WCAG's ${ext('https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html', 'pointer cancellation')} criterion: a wrong press costs nothing as long as the action only happens when the pointer comes up, and the player can still abort by letting go over nothing. WCAG 2.2 also asks that anything done by dragging can be done without dragging, and the tap and the keyboard path give that. The WAI explanation of ${ext('https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html', 'dragging movements')} has the wording.</p>`,
      },
      {
        id: 'transform', h2: 'How does the card follow the finger?',
        html: `
<p>Every card is absolutely positioned at the top left of the board, and its place is a transform, <code>translate(x px, y px)</code>, written into the inline style. A CSS transition on <code>transform</code> animates deals and undone moves in about 0.2 seconds. During a drag the <code>is-drag</code> class sets <code>transition: none</code>, so the card tracks the finger with no lag.</p>
<p>The handler does not read positions from a layout table. <code>posOf</code> parses the current <code>translate</code> out of each card's style with a regular expression, and <code>pointerdown</code> stores those positions as <code>base</code>. While the pointer moves, each card in the run is set to its base position plus the pointer's offset, and its <code>z-index</code> is 500 plus its index in the run, so the whole run travels above the table in its original order. Only <code>transform</code> changes. The browser can move a transformed element without laying the page out again, so dragging a run of a dozen cards stays cheap on an old phone.</p>
<p>The same trick makes the cancel path short. Rendering from state means the base position is always recoverable, so a dropped card needs no animation code of its own: <code>render()</code> sets the original transform, the transition is back on, and the card slides home.</p>`,
      },
      {
        id: 'drop', h2: 'Where does the card land when the finger lifts?',
        html: `
<p>There is no hit test under the finger. A fingertip covers the card it moves, and what the player lines up is the card, not the fingertip. So the drop logic takes the centre of the lead card in board coordinates, its base position plus the pointer offset plus half a card, and measures the distance to eleven candidates: the four foundation slots and the seven columns, each taken at the vertical middle of its last card, or of its empty slot.</p>
${code(`let best = null, bestD = Infinity;
// four foundations, then seven columns: centre of the slot or of the column's last card
const consider = (d, cx, cy) => {
  const dd = Math.hypot(px - cx, py - cy);
  if (dd < bestD) { bestD = dd; best = d; }
};
return bestD < L.cw * 1.3 ? best : null;`)}
<p>The nearest candidate wins, and only if it is closer than 1.3 card widths. Then the engine's <code>canDrop</code> has the last word. A foundation takes a single card of its own suit with the next rank. A column takes a card of the opposite colour with a rank one lower, and an empty column takes only a king. If the move is legal, <code>move()</code> returns the new state and the game commits it. If not, <code>render()</code> sends the card home.</p>
<p>One detail is about manners. A drop on bare felt, with no candidate in range, is silent. A drop on a column that refuses the card plays the soft refusal sound from the sound note. Letting go in the wrong place is a normal part of a drag, and the game only complains when the player aimed at something.</p>`,
      },
      {
        id: 'keys', h2: 'What does a player without a pointer do?',
        html: `
<p>The same engine rules drive a keyboard path, so it never disagrees with the mouse. Enter or Space on a face-up card picks it up with the run below it and sets <code>aria-pressed</code>. The arrow keys then step through <code>validTargets</code>, the list of every foundation and column where <code>canDrop</code> is true, skipping the card's own column and a king that already sits at the base of a column. Each target is highlighted in turn, and a live region reads out where the card would go, in a line that ends "Enter to confirm". Enter puts the card down, Escape cancels, and a second Enter without choosing a place sends the card to its best place, just as a tap does.</p>
<p>A pick-up that has no legal target does not fail silently: the card shakes and the message says that card cannot move anywhere. MDN's guide to ${ext('https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions', 'ARIA live regions')} covers the mechanism that lets a screen reader announce those lines without moving focus. A capture-phase <code>pointerdown</code> on the board clears any keyboard selection, so a player who switches to the mouse mid-move never ends up with two cards picked up.</p>
<p>The keys themselves are listed in ${G('keyboard-shortcuts', "the guide's page on keyboard shortcuts")}. If you want to see all of this on a real table, the solitaire games at ${A('/solitaire/', 'play5s.com/solitaire/')} share it. Try a drag that ends on bare felt, then one that ends a little too far from any column, and watch the difference in sound.</p>`,
      },
    ],
    sources: [
      ['MDN, Pointer events', 'https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events', 'last modified 7 October 2026'],
      ['MDN, Element.setPointerCapture()', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture', 'last modified 1 October 2025'],
      ['MDN, touch-action', 'https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action', 'last modified 20 April 2026'],
      ['MDN, pointercancel event', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/pointercancel_event', 'last modified 26 October 2026'],
      ['MDN, ARIA live regions', 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions', 'last modified 11 September 2026'],
      ['W3C, Understanding SC 2.5.2 Pointer Cancellation', 'https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html', 'updated 4 October 2026'],
      ['W3C, Understanding SC 2.5.7 Dragging Movements', 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html', 'updated 10 August 2026'],
      ['Play5s source: klondike/ui.ts lines 449 to 580 and styles/global.css lines 770 to 780', null, 'read 27 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 6 tap + finish
  {
    slug: 'solitaire-tap-to-move-and-finish-button',
    short: 'One tap, best place',
    title: 'One Tap, Best Place: Solitaire Auto-Move and Finish Logic',
    h1: 'One Tap, Best Place: Solitaire Auto-Move and Finish Logic',
    meta: 'How a tap on a Play5s solitaire card picks its destination in Klondike and FreeCell, which moves it refuses, and when the Finish button may appear.',
    blurb: 'A short ladder of places, the moves it will not suggest, and a Finish button that shows only for deals that cannot be lost.',
    figure: 'tap',
    figureAlt: 'Three panels: the Klondike tap ladder of foundation then column, the FreeCell ladder of foundation, column, free cell and empty column, and the two conditions that make the Finish button appear',
    caption: 'What a tap tries, in order, in the two games. The bottom panel is the test for the Finish button: a deal that cannot be lost, not merely a deal that looks tidy.',
    lede: `<strong>A tap on a Play5s solitaire card sends it to the first place that makes sense, and the Finish button appears only when the rest of the deal is certain to play out.</strong> Klondike tries the foundation and then the columns. FreeCell adds a free cell and an empty column as last resorts, and both games refuse moves that only shuffle a card sideways. Finish checks the deal before it shows, then plays one card every 90 milliseconds.`,
    scope: 'This note covers the Klondike and FreeCell helpers. Yukon and Forty Thieves also have a tap helper and a Finish button, built the same way.',
    sections: [
      {
        id: 'ladder', h2: 'What does a tap try first?',
        html: `
<p>When a press ends without travelling, as ${N('drag-and-drop-cards-pointer-events', 'the note on dragging')} describes, the game calls <code>autoDest</code> with the card's position. In Klondike the function, <code>src/games/klondike/engine.ts</code> lines 180 to 196, asks two questions in order.</p>
<p>First, if the card is a single card that does not already sit on a foundation, can its suit's foundation take it? If so, that is the answer. Second, which of the seven columns accepts it? The columns are tried in index order with the empty ones moved to the end, so a card that fits on a real column never takes an empty one by accident. The column the card came from is skipped. If neither question has an answer, the function returns nothing, the card shakes and the soft refusal sound plays.</p>
<p>A tap is a small decision, so the ladder is short on purpose. The player can still drag a card anywhere legal. The tap handles the common case, a card with exactly one good place.</p>`,
      },
      {
        id: 'freecell', h2: 'Why does FreeCell need a longer ladder?',
        html: `
<p>FreeCell has two more kinds of place: four free cells and eight columns that can empty out. Its <code>autoDest</code> (<code>src/games/freecell/engine.ts</code> lines 135 to 159) walks four steps:</p>
${code(`// 1. a single card goes home if its foundation takes it
// 2. otherwise the first non-empty column it builds on
// 3. otherwise a free cell, but only for a single card from a column,
//    and not when it is alone in its column
// 4. otherwise an empty column (also not when the card is alone)`)}
<p>The third step carries the rule that matters. A lone card in its column would only trade the column for a cell, so the helper refuses to park it. Columns are the scarce resource in FreeCell. Wikipedia's article on ${ext('https://en.wikipedia.org/wiki/FreeCell', 'FreeCell')} gives the formula: a move can carry the number of empty cells plus one cards, doubled for each empty column. The engine encodes it in <code>maxRun</code>, as (free cells + 1) times 2 to the power of the empty columns, with one empty column fewer counted when the destination is itself an empty column. A tap on the head of a run therefore moves the whole run, and does nothing when the run is too long for the free cells.</p>
<table>
<caption>The tap ladder in the two games</caption>
<thead><tr><th scope="col">Step</th><th scope="col">Klondike</th><th scope="col">FreeCell</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>Foundation, for a single card</td><td>Foundation, for a single card</td></tr>
<tr><th scope="row">2</th><td>First column that accepts, empty columns last</td><td>First non-empty column the card builds on</td></tr>
<tr><th scope="row">3</th><td>Nothing: shake and refusal sound</td><td>A free cell, for a single card that is not alone in its column</td></tr>
<tr><th scope="row">4</th><td>None</td><td>An empty column, unless the card is alone in its own</td></tr>
</tbody>
</table>`,
      },
      {
        id: 'refuse', h2: 'Which moves does the helper refuse on purpose?',
        html: `
<p>Several legal moves change nothing a player can see, and the helpers filter them out. In Klondike a king that already sits at the base of a column is not moved to another empty column. In FreeCell a whole column is not moved into an empty column, because the board would look the same with the move counter one higher. A card never moves from one cell to another, or from a column onto itself. FreeCell's <code>move()</code> returns nothing for the last three, so even a drag cannot make them. The Klondike king case is filtered only in the helpers, which is enough, since nobody drags a king there by accident.</p>
<p>The keyboard path repeats the king filter in <code>validTargets</code>, with a code comment that a king at the bottom of a column gains nothing. The point of the duplication is consistency. A tap and the arrow keys offer the same set of moves, so a player who learns the rules on one input never meets a different rule on another.</p>
<p>There is a human reason too. A helper that proposes a pointless move teaches the player to distrust the helper, and a counter that rises for no reason makes a tidy game look untidy. Refusing quietly is cheaper than explaining.</p>`,
      },
      {
        id: 'finish', h2: 'When does the Finish button appear?',
        html: `
<p>The button is hidden until the game can prove the rest is mechanical. The test is different in each game, because the games lose in different ways.</p>
<p><strong>Klondike</strong> (<code>engine.ts</code> line 241) asks three things: the game is not already won, the stock and the waste are both empty, and every column is face up, or empty. In Klondike the face-up cards of a column always form a descending run of alternating colours, since only legal moves build them. With nothing hidden and nothing left to turn over, the lowest card still on the table is therefore the bottom of its column, and its foundation is ready for it. That repeats until the table is clear, so the deal can no longer be lost.</p>
<p><strong>Yukon</strong> cannot lean on that argument, because it lets a player move any face-up group. Its test adds the missing piece and checks that each column is in descending rank order from top to bottom.</p>
<p><strong>FreeCell</strong> (lines 221 to 237) does not reason about shapes at all. It simulates. On copies of the foundations, the columns and the cells, it repeatedly sends any cell card or any column's bottom card to its foundation when the rank is next, and stops when nothing moves. The button shows only if all four foundations reach 13. Finish therefore never needs a free-cell trick: if the foundation moves alone cannot win, the button stays hidden and the player keeps playing.</p>
<p>The check runs on every render, through <code>finishBtn.hidden = !canFinish(state)</code>. It is cheap, because the table never holds more than 52 cards.</p>`,
      },
      {
        id: 'play', h2: 'How does Finish play the cards?',
        html: `
<p><code>finishStep</code> returns the state after the first card that can go home: Klondike and Yukon scan the columns left to right, FreeCell looks at the cells first and then the columns. The interface calls it in a loop with a 90 millisecond pause, <code>setTimeout(step, 90)</code>, and each step goes through the same <code>commit</code> path as a hand-made move. The cards fly one at a time, the move counter climbs, and the bell sound from ${N('game-sound-without-audio-files', 'the sound note')} rings for each card that goes home.</p>
<p>Pausing is a feature. A finish that played in a single frame would look like a glitch, and the pause gives the player a moment to see which cards went where. The player can still read the table while it runs, since every step leaves a valid state behind.</p>
<p>The tap and the Finish loop are shared logic across the ${A('/', 'Play5s games')}, not a feature of one table, which is why the same two buttons feel familiar in Klondike, FreeCell, Yukon and Forty Thieves. The next note, ${N('solitaire-hint-button-and-stuck-deals', 'how a solitaire Hint picks a move')}, uses the same engine functions in a different order.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, FreeCell (supermoves)', 'https://en.wikipedia.org/wiki/FreeCell', 'last edited 7 November 2026'],
      ['Wikipedia, Klondike (solitaire)', 'https://en.wikipedia.org/wiki/Klondike_(solitaire)', 'last edited 16 November 2026'],
      ['MDN, setTimeout()', 'https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout', 'read 27 November 2026'],
      ['Play5s source: klondike/engine.ts lines 180 to 253, freecell/engine.ts lines 60 to 253, yukon/engine.ts lines 213 to 222', null, 'read 27 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 7 hint
  {
    slug: 'solitaire-hint-button-and-stuck-deals',
    short: 'How Hint picks a move',
    title: 'How a Solitaire Hint Picks a Move and Spots a Stuck Deal',
    h1: 'How a Solitaire Hint Picks a Move and Spots a Stuck Deal',
    meta: 'How the Play5s Hint button ranks moves in Klondike and FreeCell, why it points at a card instead of playing it, and how it decides a deal is stuck.',
    blurb: 'A ordered list of moves, a copy of the deal that turns the whole stock, and a verdict that says stuck only after that.',
    figure: 'hint',
    figureAlt: 'Two panels: the ordered list of moves Klondike Hint tries, from foundation moves down to turning the stock, and the loop that tests a copy of the deal through every stock turn before saying no useful move is left',
    caption: 'Left: the order in which Klondike Hint looks for a move. Right: how a request to draw is checked on a copy of the deal before the game admits nothing useful is left.',
    lede: `<strong>The Hint button in Play5s solitaire never plays a card: it points at one card that has a sensible move, or at the stock, or says that no useful move is left.</strong> Klondike ranks moves foundation first, then runs that uncover a hidden card, then the waste. FreeCell removes duplicate moves and walks a five-step preference list. The stuck verdict is the careful part, because the game turns through the whole stock on a copy of the deal before it admits that nothing is left.`,
    scope: 'This note covers the Hint code of Klondike and FreeCell. Puzzle hints work differently and have their own notes.',
    sections: [
      {
        id: 'rank', h2: 'In what order does Klondike look for a move?',
        html: `
<p>A hint is only worth pressing if it tends to name the move a good player would make. Klondike's <code>hint()</code>, in <code>src/games/klondike/engine.ts</code> lines 199 to 226, is a short ordered search that returns the first hit:</p>
<ol>
<li><strong>Any card to its foundation.</strong> The sources are the top of the waste and the bottom card of each column, and a card that fits its suit's foundation is always the answer.</li>
<li><strong>A column's whole face-up run onto another column.</strong> The move starts at the first face-up card of the column, so it uncovers a face-down card or empties the column. A king that already sits at the base of its column with nothing hidden under it is skipped, because moving it gains nothing.</li>
<li><strong>The waste card onto a column.</strong></li>
<li><strong>Turn the stock</strong>, when the stock or the waste still has cards.</li>
<li><strong>Nothing</strong>, when none of the above applies.</li>
</ol>
<p>The run in step 2 is the whole face-up run on purpose. Moving only the lower part of a run leaves a face-up card on top of the same face-down one and uncovers nothing, so the search never proposes it. The ordering also never suggests taking a card down from a foundation, because that step can only be a deliberate player choice.</p>`,
      },
      {
        id: 'stuck', h2: 'How does it know a deal is stuck?',
        html: `
<p>Step 4 is not proof of anything. "Turn the stock" only says that the table has no move of its own, and the next card might supply one. Telling the player that the deal is stuck needs more, and <code>hasUsefulMove</code> (lines 229 to 238) does the work on a copy:</p>
${code(`export function hasUsefulMove(s: State): boolean {
  const x = clone(s);
  const turns = Math.ceil((x.stock.length + x.waste.length) / x.mode) + 1;
  for (let i = 0; i <= turns; i++) {
    const h = hint(x);
    if (h && h !== 'draw') return true;
    if (!draw(x, { fast: true })) return false;
  }
  return false;
}`)}
<p>The copy is made with a JSON round trip, so the player's real table is never touched. The loop runs once per stock turn: with draw 1 that is the number of stock and waste cards, with draw 3 a third of it, plus one for the recycle that puts the waste back. On each turn the same <code>hint()</code> is asked again, and a real move ends the loop with a yes. The <code>fast</code> option makes <code>draw</code> change the copy in place and skip the move log, so the whole scan costs a handful of array operations. If the stock cannot be turned any more, or the loop runs out of turns, the answer is no.</p>
<p>Only then does the interface say "No useful moves left. Try Undo or start a new game." and play the stuck sound. The word is <em>useful</em>. The scan accepts the same moves the hint accepts, so a legal shuffle that uncovers nothing, such as moving a red six from one black seven to the other, does not count. A stuck deal here means no progress is possible, which is what a player wants to know.</p>`,
      },
      {
        id: 'freecell', h2: 'How is FreeCell Hint different?',
        html: `
<p>FreeCell has too many legal moves to try them in a fixed scan. <code>legalMoves</code> (<code>src/games/freecell/engine.ts</code> lines 162 to 181) lists every legal move and prunes duplicates first: one free cell is as good as another, so only the first free cell is a destination, and one empty column is as good as another. Cell to cell, a column onto itself and a whole column into an empty column are dropped as well. The hint then picks from what is left by a five-step preference, written as comments in the source:</p>
<table>
<caption>FreeCell Hint preferences, in order</caption>
<thead><tr><th scope="col">Rank</th><th scope="col">Move</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>Any card to a foundation</td></tr>
<tr><th scope="row">2</th><td>A card out of a cell onto a column</td></tr>
<tr><th scope="row">3</th><td>A run onto a column, preferring a move that uncovers a card the foundation wants next; moves that only shuffle a run already sitting on the card it builds on are skipped, and longer runs win</td></tr>
<tr><th scope="row">4</th><td>Park a card in a cell when that uncovers a card the foundation wants, or a card that can build on a column</td></tr>
<tr><th scope="row">5</th><td>Any move that does not just trade a column for a cell</td></tr>
</tbody>
</table>
<p>Two helpers carry the logic. <code>under</code> finds the card beneath the one that moves, which is what the move uncovers. <code>wantedByFoundation</code> is true when that card's rank is one more than the cards already on its suit's foundation. Together they give the hint a sense of purpose: it prefers moves that free the next card the game needs. The list returns nothing only when there is no legal move at all.</p>`,
      },
      {
        id: 'show', h2: 'How is the answer shown?',
        html: `
<p>Klondike's Hint names a card, not a destination. <code>doHint</code> in <code>klondike/ui.ts</code> (lines 347 to 357) marks the chosen card, and the cards that travel with it, with the <code>is-hint</code> class for 1.4 seconds, or the stock slot for 1.2 seconds, and plays the hint sound. It also writes a line such as "Try moving the 7 of hearts." into a live region for screen readers, the same mechanism described in ${N('drag-and-drop-cards-pointer-events', 'the dragging note')}. The same sentence is printed on the table for four seconds, for players who do not hear the live region. FreeCell's version goes one step further and lights the destination too, the card it would land on, the foundation slot, the free cell or the empty column, and the spoken line says where.</p>
<p>Hint never changes the game. <code>doHint</code> does not call the commit path, and the engine's score table has no entry for a hint, so pressing it costs no points and no moves. The guide covers the player's side in ${G('undo-and-hint', "the page on Undo and Hint")}.</p>
<p>On 27 November 2026, 49 of the 51 open games have a Hint button. The games gathered on ${A('/card-games/', 'the card-game hub')} use ordered-search hints like these, and the number puzzles use something different: a solver that can give a reason. ${N('minesweeper-safe-first-click-solver-hints', 'Minesweeper')}, ${N('sudoku-unique-solution-technique-levels', 'Sudoku')} and ${N('nonogram-line-solver-dynamic-programming', 'Nonogram')} each explain a hint by the rule that forces the move, because for those games a hint without a reason is just an answer.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, Klondike (solitaire)', 'https://en.wikipedia.org/wiki/Klondike_(solitaire)', 'last edited 16 November 2026'],
      ['Wikipedia, FreeCell', 'https://en.wikipedia.org/wiki/FreeCell', 'last edited 7 November 2026'],
      ['MDN, ARIA live regions', 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions', 'last modified 11 September 2026'],
      ['Play5s source: klondike/engine.ts lines 199 to 238, freecell/engine.ts lines 121 to 218, klondike/ui.ts lines 347 to 361, i18n/ui/en.ts lines 101 to 107', null, 'read 27 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 8 minesweeper
  {
    slug: 'minesweeper-safe-first-click-solver-hints',
    short: 'Minesweeper logic',
    title: 'Minesweeper Logic: Safe First Click, Chording and a Solver',
    h1: 'Minesweeper Logic: Safe First Click, Chording and a Solver',
    meta: 'How Play5s Minesweeper places mines after the first tap, opens areas, handles long-press flags and chording, and finds hints and no-guess boards with a solver.',
    blurb: 'Mines placed after the first tap, three layers of deduction, and a solver that cannot see the mines.',
    figure: 'mines',
    figureAlt: 'A row of three revealed numbers 1, 2 and 1 above five closed cells, with the subtraction that shows cells two and four are mines and cells one, three and five are safe',
    caption: 'The classic 1-2-1 along a wall. Subtracting one number from another leaves a single unknown cell, and the rest follows.',
    lede: `<strong>Play5s Minesweeper places its mines only after the first tap, keeps the tapped cell and its neighbours clear, and uses one solver for three jobs: the Hint button, the chord check and the No-guess mode.</strong> The solver reads only the numbers the player can see, in three layers of deduction, so a hint is always fair. No-guess boards are made by testing a layout with that solver and moving mines out of any spot where it stalls.`,
    scope: 'This note covers the rules, the controls and the solver of the Minesweeper page.',
    sections: [
      {
        id: 'first', h2: 'Why is the first tap always safe?',
        html: `
<p>The board does not exist until the player touches it. <code>createGame</code> builds empty arrays and a flag, <code>generated</code>, set to false. The first <code>applyOpen</code> call sees that flag and only then places the mines (<code>src/games/minesweeper/engine.ts</code> lines 413 to 426). The placement function builds a safe zone from the tapped cell and its neighbours, takes every other cell as a pool, shuffles the first <em>mine count</em> entries of the pool with a partial Fisher-Yates pass, and marks those cells as mines.</p>
<p>The safe zone is the useful part. Wikipedia's ${ext('https://en.wikipedia.org/wiki/Minesweeper_(video_game)', 'Minesweeper article')} notes that in some variants the first click is guaranteed to be safe, and some further guarantee that every adjacent cell is safe as well. Play5s does both. The first tap lands on a zero, so it opens an area, and a player never begins with a lonely number and a guess.</p>
<p>A flag before the first tap is refused for the same reason: there is no board to flag yet. After that, opening a cell runs a breadth-first fill. Every zero cell opens its eight neighbours, skipping flagged cells and mines, and the queue continues through any new zeros. The game is won when the number of opened cells equals the number of safe cells. The remaining mines are then flagged automatically, so the counter lands on zero.</p>
<table>
<caption>The four boards</caption>
<thead><tr><th scope="col">Mode</th><th scope="col">Size</th><th scope="col">Mines</th></tr></thead>
<tbody>
<tr><th scope="row">Beginner</th><td>9 by 9</td><td>10</td></tr>
<tr><th scope="row">Intermediate</th><td>16 by 16</td><td>40</td></tr>
<tr><th scope="row">Expert</th><td>30 by 16</td><td>99</td></tr>
<tr><th scope="row">No-guess</th><td>16 by 16</td><td>40</td></tr>
</tbody>
</table>`,
      },
      {
        id: 'controls', h2: 'How do flags and chords work on a phone?',
        html: `
<p>A mouse has a right button, and a phone has none. The grid's pointer handlers treat a right-click as the ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event', '<code>contextmenu</code> event')}, which flags a closed cell and chords an opened number. A middle-button press chords as well. On touch, a press that stays on a closed cell for 320 milliseconds plants a flag, and the handler gives a short buzz where the browser supports ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate', '<code>navigator.vibrate</code>')}, 15 milliseconds long.</p>
<p>Two guards keep a long press from becoming a mistake. If the finger moves more than 10 pixels the timer is cancelled, so a scroll or a slide never plants a flag. And when the press does flag, the <code>click</code> event that follows on release is swallowed with a one-shot variable, so the same touch does not also open the cell it just flagged.</p>
<p><em>Chording</em> is the experienced player's shortcut. When the number of flags around an opened number equals that number, one chord opens every closed, unflagged neighbour at once. The rules are in <code>applyChord</code>: the cell must be opened, its number above zero, the flag count exactly right and at least one target left. A wrong flag is the player's risk, because the chord opens the cell the flag was hiding, and if that cell holds a mine the game is lost, as in the standard game. Numbers that are ready to chord get an <code>is-chordable</code> class. The keyboard has its own path, with arrow keys to move, Enter or Space to open and G to flag.</p>`,
      },
      {
        id: 'layers', h2: 'How does the solver deduce a safe cell?',
        html: `
<p>The solver, <code>src/games/minesweeper/solver.ts</code>, receives a view of the board, one number per cell: 0 to 8 for an opened number, -1 for a closed cell, -2 for a cell already known to be a mine. It never receives the real mine layout. <code>deduceStep</code> tries three layers and stops at the first that finds something:</p>
<ol>
<li><strong>Counting.</strong> If every mine is already accounted for, all closed cells are safe. If the closed cells exactly equal the mines left, they are all mines. Then, for each opened number, the solver subtracts the mines it already knows about. If nothing remains, the unknown neighbours are safe. If the remainder equals the unknown neighbours, they are all mines. Anything in between becomes a <em>constraint</em>: these cells hold exactly this many mines.</li>
<li><strong>Subtraction.</strong> For two constraints A and B that share a cell, the solver compares the cells that belong to only one of them. If B needs as many more mines than A as B has private cells, then every private cell of B is a mine and every private cell of A is safe. This one rule handles the patterns players name, such as 1-2-1 and 1-1 on a wall, without recursion.</li>
<li><strong>Enumeration.</strong> The frontier is split into connected pieces, and for each piece of at most 20 cells (<code>MAX_COMPONENT_CELLS</code>) the solver tries every consistent assignment of mines, capped at 12,000 recursion nodes. A cell that is a mine in every solution is a mine, and one that is a mine in none is safe. The total mine count is added to the checks, which matters near the end of a game.</li>
</ol>
<p>The picture above shows layer 2 on the textbook case. With the numbers 1, 2 and 1 above five closed cells, the first number says its three cells hold one mine and the second says its own three hold two. Subtracting leaves the fourth cell with one more mine than the first, which can only mean a mine at the fourth and none at the first. The same step from the other side finds the second cell as a mine and the fifth as safe.</p>`,
      },
      {
        id: 'hint', h2: 'Why can the Hint button not cheat?',
        html: `
<p>The hint calls <code>findLogicalHint</code>, which builds its view only from the cells the player has opened. It ignores the player's flags, so a wrong flag cannot steer it, and it runs up to eight passes of <code>deduceStep</code>, adding the mines it proves as it goes. It prefers, in order, a proven safe cell that is still closed, a proven mine that is not yet flagged, and finally a number that is ready to chord, and for that last one it checks that every flag around the number is itself proven. If none of the three exists it returns nothing, because the numbers on the board do not prove any move.</p>
<p>That fairness is deliberate. A hint that peeked at the board would sometimes point to a safe cell that no amount of reasoning could justify, and the player would learn nothing from it. A hint made from visible numbers is a lesson: every one can be reproduced with a pencil. The same idea shapes the hints in ${N('sudoku-unique-solution-technique-levels', 'Sudoku')}, where a hint names the technique, and the other logic puzzles. The overview of ${N('solitaire-hint-button-and-stuck-deals', 'how a card Hint works')} shows the contrast with a ordered list.</p>`,
      },
      {
        id: 'noguess', h2: 'How is a board made so that it never needs a guess?',
        html: `
<p>The fourth mode, No-guess, is 16 by 16 with 40 mines and a promise: a player who reasons correctly never has to gamble. The generator keeps the promise by testing, not by construction. <code>generateBoard</code> (lines 256 to 329) works in a loop of up to 24 attempts. Each attempt places a fresh layout with the safe zone around the first tap, then asks <code>solveKnownBoard</code> to play it from that tap using only the deduction layers above. If the solver finishes, the board is accepted.</p>
<p>If the solver stalls, it reports the cells where it stopped: the stalled frontier and the closed cells beyond it, which no number touches. The generator then moves one mine from the stuck frontier to a safe cell in the unreachable interior, or the reverse, and tries again. It allows ten such swaps per attempt. Moving a mine away from the frontier breaks a local 50-50, and moving it into the interior hides it from the numbers. The comment in the source credits this idea to Simon Tatham's Portable Puzzle Collection, and calls the case where all 24 attempts fail extremely rare, under one in ten thousand.</p>
<p>The check runs once, at the moment the first tap lands, because that is when the safe zone is known. The other three modes skip it and place mines in a single pass. Try the four modes among the ${A('/puzzle-games/', 'play5s.com/puzzle-games/')} and compare how the opening feels.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, Minesweeper (video game)', 'https://en.wikipedia.org/wiki/Minesweeper_(video_game)', 'last edited 23 November 2026'],
      ['MDN, contextmenu event', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event', 'last modified 26 October 2026'],
      ['MDN, Navigator.vibrate()', 'https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate', 'last modified 30 November 2025'],
      ['MDN, Pointer events', 'https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events', 'last modified 7 October 2026'],
      ['Play5s source: minesweeper/engine.ts lines 39 to 329 and 413 to 600, minesweeper/solver.ts lines 51 to 640, minesweeper/ui.ts lines 686 to 760', null, 'read 27 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 9 sudoku
  {
    slug: 'sudoku-unique-solution-technique-levels',
    short: 'Sudoku levels',
    title: 'Sudoku Unique Solutions and Difficulty Graded by Technique',
    h1: 'Sudoku Unique Solutions and Difficulty Graded by Technique',
    meta: 'How Play5s checks that a Sudoku has one solution with bitmasks, digs clues symmetrically, and sets the level by the hardest human technique the puzzle needs.',
    blurb: 'A bitmask solver that stops at two answers, symmetric digging, and a ladder of human techniques that names each level.',
    figure: 'sudoku',
    figureAlt: 'A ladder of thirteen Sudoku techniques with weights from 4 to 500, grouped into tiers one to six, and the five levels easy, medium, hard, expert and evil that each tier range maps to',
    caption: 'The techniques a puzzle may require, with the weights the grader adds up. The hardest tier a puzzle needs sets its level.',
    lede: `<strong>Play5s Sudoku checks uniqueness with a bitmask solver that stops at a second solution, and sets the level by the hardest human technique the puzzle needs, not by the number of clues.</strong> Clues are removed in symmetric pairs and a removal is kept only while exactly one solution remains. A simulated human solver then solves the grid with singles, locked candidates, pairs, triples and fish, and the tier of the hardest step names the level from Easy to Evil. The Hint button uses the same solver.`,
    scope: 'This note covers the 9 by 9 Sudoku logic: the uniqueness check, the clue digger, the grader and the hint.',
    sections: [
      {
        id: 'unique', h2: 'How do you check that a puzzle has exactly one solution?',
        html: `
<p>A Sudoku is only fair if it has one answer. Proving that by hand is hard, but a program can count: search for solutions and stop as soon as the count reaches two. <code>countSolutions(board, limit = 2)</code> in <code>src/games/sudoku/generator.ts</code> (lines 183 to 262) does exactly that, and a puzzle is accepted when it returns 1.</p>
<p>The solver keeps the state in three small arrays of 9 integers, one per row, column and box. Each integer is a bit mask, with bit 0 for the digit 1 up to bit 8 for the digit 9. A cell's candidates are the digits not yet used by its row, its column or its box, which is a bitwise OR of three masks and a complement. MDN's pages on ${ext('https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND', 'bitwise operators')} and the typed ${ext('https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array', '<code>Uint16Array</code>')} describe the tools. A lookup table of 512 entries gives the number of set bits, so counting a cell's candidates is one array read.</p>
<p>The search picks the empty cell with the fewest candidates, the <em>minimum remaining values</em> rule, and stops looking the moment it finds a cell with a single candidate. It places a digit, flips three bits, recurses, and flips them back. As soon as <code>solutions</code> reaches the limit, the loops break. Wikipedia's page on ${ext('https://en.wikipedia.org/wiki/Sudoku_solving_algorithms', 'Sudoku solving algorithms')} describes plain backtracking, and the fewest-candidates rule is the standard way to keep it short: dead ends appear early because the most constrained cell is tried first.</p>`,
      },
      {
        id: 'dig', h2: 'How are clues taken away?',
        html: `
<p>The digger starts from a finished grid and removes clues. It works in pairs. Cell <code>i</code> and cell <code>80 - i</code> are the same distance from the centre, so removing both keeps the printed pattern symmetric under a half turn, the look that printed puzzles have. After each removal the digger calls <code>countSolutions(puzzle, 2)</code>. If the answer is 1 the clues stay removed, and if not they are put back. After the pairs it tries the centre cell on its own. For every level above Easy, a second phase removes single cells in a shuffled order, which can reach puzzles with fewer clues than symmetry allows.</p>
<p>Each level has its own clue range and its own attempt budget:</p>
<table>
<caption>Target number of clues per level</caption>
<thead><tr><th scope="col">Level</th><th scope="col">Clues</th><th scope="col">Attempts</th></tr></thead>
<tbody>
<tr><th scope="row">Easy</th><td>36 to 43</td><td>8</td></tr>
<tr><th scope="row">Medium</th><td>27 to 32</td><td>8</td></tr>
<tr><th scope="row">Hard</th><td>24 to 29</td><td>8</td></tr>
<tr><th scope="row">Expert</th><td>22 to 27</td><td>8</td></tr>
<tr><th scope="row">Evil</th><td>21 to 26</td><td>8</td></tr>
</tbody>
</table>
<p>The ranges overlap, which is the point. A grid with 25 clues can be Hard or Evil, depending on what it takes to solve it, so the clue count only decides how far to dig. It does not decide the level.</p>`,
      },
      {
        id: 'grade', h2: 'How is a level decided?',
        html: `
<p>A dug puzzle goes to <code>gradePuzzle</code>, which plays it the way a person would. <code>nextHumanStep</code> tries techniques from the cheapest to the most expensive and applies the first that works: a full house (the last empty cell of a row, column or box), a hidden single, a naked single, a pointing pair or triple, box-line reduction, naked and hidden pairs, naked and hidden triples, X-Wing, XY-Wing and Swordfish. The names follow the usual teaching vocabulary, for example the techniques listed on ${ext('https://www.sudokuwiki.org/Strategy_Families', 'SudokuWiki')}, where XY-Wing is called Y-Wing. Every technique carries a weight and a tier:</p>
<table>
<caption>Technique weights and tiers in the grader</caption>
<thead><tr><th scope="col">Tier</th><th scope="col">Techniques (weight)</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>Full house (4), naked single (8), hidden single (14)</td></tr>
<tr><th scope="row">2</th><td>Pointing (50), box-line reduction (55)</td></tr>
<tr><th scope="row">3</th><td>Naked pair (70), hidden pair (90)</td></tr>
<tr><th scope="row">4</th><td>Naked triple (110), hidden triple (130), X-Wing (180)</td></tr>
<tr><th scope="row">5</th><td>XY-Wing (220), Swordfish (260)</td></tr>
<tr><th scope="row">6</th><td>Forcing chains (500)</td></tr>
</tbody>
</table>
<p>The grader adds the weights of every step it takes into a score and remembers the highest tier it needed. The level follows the peak, not the sum: tier 1 only is Easy, tier 2 Medium, tier 3 Hard, tiers 4 and 5 Expert. If the solver stalls with cells left, no technique in the list can move, and the puzzle is Evil. Using the peak is a fair choice because one X-Wing makes a puzzle harder than a hundred singles, and the sum would hide it.</p>
<p>A puzzle that misses its target level is not shown at that level. The generator tries again, up to the attempt budget in the table, and a grid that never hits the exact tier is kept only as the nearest one.</p>`,
      },
      {
        id: 'hint', h2: 'How does the Hint button explain itself?',
        html: `
<p>The hint reuses the grader. <code>findLogicalHint</code> (lines 1016 to 1083) first compares the player's digits with the solution and returns an error hint for the first digit that disagrees: "Check row 3, column 7: 4 does not fit the solution." This comes first so that a logic hint never builds on a mistake. Without errors it runs the human solver from the current grid and returns the first placement it finds. If an elimination such as a pair or a pointing triple came before the placement, the hint reports that technique and the row, column or box where it works, with a line like "Hint (Hidden Single in row 4): try 6 at row 4, column 2."</p>
<p>For Evil grids the human solver may stall. The hint then falls back to the most constrained empty cell and gives its digit from the solution, labelled as a logical chain. Every other hint teaches a real technique, which is why the button is worth pressing more than once. A hint that only said "put a 6 here" would finish the puzzle. A hint that says where to look makes the next one easier to find without it.</p>
<p>Both checks, uniqueness and grading, sit in plain functions with no page code, so one file feeds the puzzle, the grader and the hint, and no level is ever sorted by hand. The project's own description of what it offers is on ${A('/about/', 'the About page at Play5s')}. For the same idea applied to a different grid, see ${N('nonogram-line-solver-dynamic-programming', 'the Nonogram line solver')}.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, Sudoku solving algorithms', 'https://en.wikipedia.org/wiki/Sudoku_solving_algorithms', 'last edited 4 November 2026'],
      ['SudokuWiki, Strategy Families', 'https://www.sudokuwiki.org/Strategy_Families', 'last modified 30 June 2025'],
      ['MDN, Bitwise AND (&)', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND', 'last modified 23 November 2026'],
      ['MDN, Uint16Array', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array', 'last modified 26 October 2026'],
      ['Play5s source: sudoku/generator.ts lines 183 to 262, 435 to 470, 522 to 570, 949 to 1083 and 1160 to 1245, i18n/ui/en.ts lines 1495 to 1509', null, 'read 27 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 10 nonogram
  {
    slug: 'nonogram-line-solver-dynamic-programming',
    short: 'Nonogram line solver',
    title: 'A Nonogram Line Solver With Dynamic Programming',
    h1: 'A Nonogram Line Solver With Dynamic Programming',
    meta: 'How the Play5s Nonogram checks every puzzle with a dynamic-programming line solver, builds puzzles that need no guessing, and explains hints by row and column.',
    blurb: 'One small table that finds what every placement of a line agrees on, and the puzzle builder, hint and clue crossing-off that use it.',
    figure: 'nonogram',
    figureAlt: 'A line of seven cells with the clue 3 2, three valid placements stacked above a result row in which only cells two, three and six are certainly filled',
    caption: 'Clue 3 2 on a line of seven cells has three valid placements. The cells they all fill, two, three and six, are certain. The other cells stay unknown.',
    lede: `<strong>The Play5s Nonogram runs every puzzle through a line solver that asks what all legal placements of one row or column have in common, and a puzzle is only used if that logic alone can finish it.</strong> The solver is a dynamic-programming table with one entry for each group and position, and it feeds three things: the puzzle builder, the Hint button and the greying of clue numbers that are already satisfied.`,
    scope: 'This note covers the line-solving logic of the Nonogram page, not the painting controls.',
    sections: [
      {
        id: 'line', h2: 'What does solving a single line mean?',
        html: `
<p>A nonogram clue such as 3 2 says that the line holds a run of three filled cells and then a run of two, in that order, with at least one blank between them. Wikipedia's article on ${ext('https://en.wikipedia.org/wiki/Nonogram', 'nonograms')} describes the puzzle and says a properly constructed one has only one way to fit all the runs. Solving a line is a smaller problem than solving the puzzle: given what the player already knows about each cell, find every cell whose state is the same in all legal placements.</p>
<p>Take seven cells and the clue 3 2. The shortest line that can hold it needs six cells, so there is one cell of slack. The three runs can sit in three ways, as the figure shows. Cells two, three and six are filled in every one of them, so they are certain. The first cell is filled in two placements and blank in one, so it stays unknown. That is the whole idea, and it is the overlap trick that experienced solvers do by eye, done exactly.</p>
<p>The solver keeps a mask for each cell. Bit 1 means the cell can be blank, bit 2 means it can be filled, and 3 means unknown. The output mask of a line is the union of the cell values over all legal placements. A cell whose union is a single bit is solved.</p>`,
      },
      {
        id: 'dp', h2: 'Why a table instead of trying every placement?',
        html: `
<p>A 20-cell line with five runs has many placements, and a puzzle asks for the same answer over and over as the rows and columns inform each other. <code>solveLine</code> (<code>src/games/nonogram/engine.ts</code> lines 178 to 242) avoids the explosion with a table, in the spirit of ${ext('https://en.wikipedia.org/wiki/Dynamic_programming', 'dynamic programming')}. The question "can the groups from index g on be placed in the cells from position pos on?" depends only on those two numbers, so the answer is stored the first time it is computed.</p>
${code(`const dp = (pos, g) => {
  if (pos === n) return g === k;
  if (n - pos < minNeed[g]) return false;      // not enough room left
  const cached = memo[g * stride + pos];
  if (cached !== 0) return cached === 2;
  let ok = false;
  // blank at pos?
  if ((inMask[pos] & 1) && dp(pos + 1, g)) { outMask[pos] |= 1; ok = true; }
  // start group g at pos? every cell must allow filled, the next must allow blank
  if (g < k && fits(pos, clues[g])) {
    if (dp(next, g + 1)) { mark filled cells and the separator; ok = true; }
  }
  memo[g * stride + pos] = ok ? 2 : 1;
  return ok;
};`)}
<p>The version in the source is a little longer, but this is its shape. Two branches at each step: put a blank at the current position, or start the next run there. A run may start only if every cell it covers can be filled and the cell after it can be blank, unless it is the last run. A suffix-sum table, <code>minNeed</code>, rejects branches early when the remaining cells cannot hold the remaining runs. The memo is a typed array of <code>(groups + 1) times (cells + 1)</code> entries, so the work grows with the line length times the number of runs, not with the number of placements.</p>
<p>The table also gives the union for free. Whenever a branch succeeds, it sets the bits for the cells it chose in <code>outMask</code>. A later visit to the same state returns the cached answer without marking again, which is safe because the first visit already marked every cell reachable from that state. The result is the exact union over all placements. It is never a guess, and it never misses a placement.</p>`,
      },
      {
        id: 'propagate', h2: 'How do rows and columns help each other?',
        html: `
<p><code>solveByLineLogic</code> (lines 249 to 313) runs the line solver on every row, writes what it learns into the board, and marks the crossing columns as dirty. Then it does the columns, and marks rows dirty for any cell that changed. It repeats until a full pass changes nothing. A line that is not dirty is skipped, so a solved region costs nothing. If any line has no legal placement at all, the function reports a contradiction. If the pass ends with every cell decided, the puzzle is solved, and the function also reports how many passes it took.</p>
<p>That count has a use. A puzzle that falls to a single sweep is boring, so on the 10, 15 and 20 sizes the builder asks for at least two passes, and gives up the requirement only after many attempts.</p>
<p>The same function guarantees fairness. A puzzle solved by line logic alone has no point where the player must guess, and a line-solvable grid has exactly one solution, since each step was forced. That guarantee, not a hand check, is how a Play5s Nonogram is accepted, whatever the size from 5 by 5 up to 20 by 20.</p>`,
      },
      {
        id: 'build', h2: 'How does the builder keep puzzles solvable?',
        html: `
<p>The picture comes first. The builder draws a candidate with symmetric stamps and some smoothing, computes its clues, and hands them to <code>solveByLineLogic</code>. Sometimes cells remain undecided because a small block of cells can be swapped without changing any clue, the classic ambiguous 2 by 2 pattern. The builder then flips one undecided cell and tries again. The number of flips is limited by size, 6, 12, 18 and 26 for the four sizes, and a candidate that keeps failing is thrown away. The builder will try up to 120 candidates.</p>
<p>A well-formed check rejects the rest. Every row and column must contain a filled cell, and the picture must cover between 36 and 78 percent of the area, so a grid is never a few lonely dots or a solid block. The checks are plain functions, with no page code in them. Anything that looks like a picture and passes them can be played.</p>`,
      },
      {
        id: 'hint', h2: 'How do hints and crossed-off clues use the same solver?',
        html: `
<p>The Hint button (<code>hint</code>, lines 869 to 950) first looks for mistakes: a filled cell where the solution is blank, or a cross where it is filled. Then it runs <code>solveLine</code> on every row and column with the player's own marks as input and keeps the first cell that the line proves. A cell the solver proves filled comes before a cell it proves blank. The message names the line, for instance "Row 4 forces row 4, column 6 to be filled." The player sees which row or column to study, not only a square to press.</p>
<p>The clue numbers have a quieter helper. <code>lineClueStatus</code> compares the runs the player has made with the clue and greys out the clue numbers that are satisfied. It scans from the left and from the right, crossing off a clue only when a run of that length is closed by a border or a cross mark. A line with a longer run than any clue, or more filled cells than the clue total, is flagged as over. The same logic is written as plain functions, so any size of puzzle gets it. The puzzles live among the ${A('/puzzle-games/', 'logic puzzles')} of the portal, and the row-by-row reasoning here is the cousin of the technique ladder in ${N('sudoku-unique-solution-technique-levels', 'the Sudoku note')}.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, Nonogram', 'https://en.wikipedia.org/wiki/Nonogram', 'last edited 10 November 2026'],
      ['Wikipedia, Dynamic programming', 'https://en.wikipedia.org/wiki/Dynamic_programming', 'last edited 13 November 2026'],
      ['MDN, Uint8Array', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array', 'last modified 26 October 2026'],
      ['Play5s source: nonogram/engine.ts lines 25 to 40, 178 to 313, 428 to 535, 591 to 674 and 869 to 950', null, 'read 27 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 11 backgammon
  {
    slug: 'backgammon-computer-counts-36-rolls',
    short: 'Backgammon shots',
    title: 'How a Backgammon Computer Counts Shots From 36 Rolls',
    h1: 'How a Backgammon Computer Counts Shots From 36 Rolls',
    meta: 'How the Play5s backgammon opponent weighs risk by counting the dice rolls that hit a lone checker, adds a pip-lead evaluation, and sets its three levels.',
    blurb: 'Two 18-bit masks per blot, an evaluation in pips, and three levels that differ in what they look at.',
    figure: 'backgammon',
    figureAlt: 'Two six by six grids of dice rolls with the rolls that hit a lone checker shaded: 17 of 36 rolls for a checker six points away and 6 of 36 for one eight points away',
    caption: 'Each cell is one roll of two dice. The shaded rolls hit a lone checker six points away (17 of 36) and eight points away (6 of 36), with no blocked points in between.',
    lede: `<strong>The Play5s backgammon opponent measures risk by counting, for every lone checker, how many of the 36 dice rolls would hit it, and turns that count into an expected loss in pips.</strong> Each blot gets two 18-bit masks, one per half of the roll table. A hand-written evaluation adds the pip lead, the shape of the points held and the expected loss, and three levels choose among the plays by looking at less or more of it. There is no neural network and nothing to download.`,
    scope: 'This note covers only how the computer player chooses its play. It does not cover the rules, the board drawing or the dice.',
    sections: [
      {
        id: 'shots', h2: 'What is a shot, and how do you count one?',
        html: `
<p>A single checker on a point is a <em>blot</em>. An opponent hits it by landing a checker on that point, and the hit sends it back to the bar. Wikipedia's ${ext('https://en.wikipedia.org/wiki/Backgammon', 'backgammon article')} defines the rules of hitting. How likely a hit is depends on how many of the 36 equally likely dice rolls let the opponent do it. Players call each hitting roll a <em>shot</em>.</p>
<p>The count has two parts. If the hitter is six points or fewer behind the blot, any roll with a die of exactly that distance hits it directly: 11 rolls out of 36. Combination shots need both dice, or the repeated die of a double. A roll of 5 and 1 hits at distance six by moving 5 and then 1, or the other way round, but only if the point where the first checker would stop is not held by two opposing checkers. The code, <code>hitMask</code> in <code>src/games/backgammon/bot.ts</code> lines 75 to 93, handles all of this. For distances up to 24 it precomputes two tables, <code>DIRECT</code> and <code>COMBO</code>, at start-up. A double can hit at multiples of its pip value, up to four steps, and every intermediate point must be open. A non-double needs one of its two orders to pass through an open point.</p>
<p>The figure shows the answers when nothing is blocked: a blot six away is hit by 17 of the 36 rolls, one eight away by 6. Those are the numbers backgammon players learn as a first lesson. The program computes them from the same rules instead of storing them.</p>`,
      },
      {
        id: 'masks', h2: 'Why store a roll table as two 18-bit masks?',
        html: `
<p>A roll is a pair of dice, so the table has 36 entries, with roll number <code>(a - 1) * 6 + (b - 1)</code>. A set of rolls is a set of numbers from 0 to 35, and the neat storage for a set of small numbers is one bit per number. JavaScript's bitwise operators work on 32-bit integers, as ${ext('https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR', 'MDN explains', )}, so 36 bits do not fit in one value. The code splits the table into two halves of 18 bits, rolls 0 to 17 and rolls 18 to 35, and keeps each blot's shots as a pair of numbers.</p>
<p>Combining the shots of several attackers or several blots is then a bitwise OR, and counting shots is a population count, <code>bits(l) + bits(h)</code>. Both are a few machine instructions. The earlier tables mean no dice are ever rolled during the computer's thinking, since it reasons about all 36 outcomes at once and each costs almost nothing.</p>
<p>A checker waiting on the bar changes the count, because it must enter first. <code>hitMaskBar</code> handles that case: a hit needs the entering die to open a point and the other die to finish the hit, or the entering checker itself to land on the blot. With one checker on the bar the mask is exact. With more, the source calls it a close estimate that counts only the hits made while entering.</p>`,
      },
      {
        id: 'risk', h2: 'How do shots turn into a loss in pips?',
        html: `
<p>A blot that is hit costs its owner the distance it had already travelled and the tempo of having to enter again. <code>blotRisk</code> (lines 96 to 117) sets that cost at <code>25 - q + 6 + 2.2 * oppHome</code> pips for a blot on point q, where the last term adds 2.2 for every home-board point the opponent already holds, since each one makes re-entering harder. Blots that no opposing checker can reach any more are skipped as safe.</p>
<p>The expected loss is then an average over all 36 rolls. For each roll, the program takes the worst cost among the blots that roll can hit, so a roll is counted once, at its most expensive victim, and the 36 numbers are summed and divided by 36. The result is a single figure in pips that goes straight into the evaluation. It is a plain expectation, so it compares risks that look unlike each other, such as one blot at distance 6 against two blots at distance 9.</p>`,
      },
      {
        id: 'eval', h2: 'What does the evaluation add up?',
        html: `
<p><code>evalPos</code> (lines 162 to 180) scores a position for the player who has just moved, in pips, so every term has the same unit. Wikipedia's article describes the ${ext('https://en.wikipedia.org/wiki/Backgammon', 'pip count')} as the measure of a racing lead. The program starts from that difference and adds the rest:</p>
<ul>
<li><strong>Pip lead:</strong> the opponent's pip count minus the player's. In a pure race, with no contact left, this and a small bonus per checker borne off are all that count.</li>
<li><strong>Structure:</strong> a table of values for points held by two or more checkers, in which the 6-point and the 5-point are worth most, then the bar point, anchors in the opponent's home board are rewarded, a run of three or more adjacent points earns a bonus that grows with its square, and a stack of more than three on one point is penalised, except on the 6, 8 and 13 points. The opponent's structure counts against the player at 0.85.</li>
<li><strong>Blot risk:</strong> the expected loss above, subtracted.</li>
<li><strong>Bar:</strong> 5 pips for every opposing checker waiting to enter.</li>
<li><strong>Threats:</strong> for each opposing blot the player can hit next turn, its shots out of 36 times its value, discounted to 0.35 because the opponent moves first.</li>
</ul>
<p>Everything is hand-set and small enough to read. That is a deliberate choice for a page: there is no model file, and every number in the list can be changed and re-tested.</p>`,
      },
      {
        id: 'levels', h2: 'What changes between the three levels?',
        html: `
<p>The levels choose among the plays the evaluation ranks. <strong>Easy</strong> adds random noise of up to 16 pips to every score, skips the threat term and never doubles. <strong>Normal</strong> plays the best-scoring play. <strong>Sharp</strong> takes the top three plays that lie within 5 pips of the best score, except in a pure race, then looks at the opponent's replies: for each of the 21 distinct rolls, weighted 1 for doubles and 2 for the others so the weights make 36, it finds the opponent's best answer by the quick evaluation and scores the position after it. The final order blends the shallow score with 0.9 of that deeper number. That second look is the only search the program does, and it covers one ply.</p>
<p>The doubling cube follows from a win probability. In a race, the chance to win comes from a normal distribution of the pip difference, with a few pips for the roll and a spread that grows with the square root of the race length. With contact it is a squashed version of the evaluation. The normal curve is evaluated with the polynomial that Abramowitz and Stegun give as equation 7.1.26, listed among the ${ext('https://en.wikipedia.org/wiki/Error_function', 'approximations of the error function')}. Normal and Sharp double when the chance to win is at least 72 and 69 percent, never above 97, and accept a double from 22 and 25 percent. Easy never doubles and accepts from 12.</p>
<p>For the game itself, see the board games gathered at ${A('/board-games/', 'play5s.com/board-games/')}. For another opponent that thinks in a browser tab, ${N('chess-engine-browser-tab-node-budget', 'the chess note')} explains why Play5s limits search by nodes instead of seconds.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, Backgammon', 'https://en.wikipedia.org/wiki/Backgammon', 'last edited 26 November 2026'],
      ['Wikipedia, Error function (approximations of Abramowitz and Stegun)', 'https://en.wikipedia.org/wiki/Error_function', 'last edited 9 October 2026'],
      ['MDN, Bitwise OR (|)', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR', 'last modified 23 November 2026'],
      ['Play5s source: backgammon/bot.ts lines 1 to 265', null, 'read 27 November 2026'],
    ],
  },
];
