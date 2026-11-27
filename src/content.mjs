// All page text for the Play5s developer pages. Pages are plain HTML strings; build.mjs checks title and meta lengths, headings and links.
import { MORE_NOTES } from './notes2.mjs';

export const SITE = {
  url: 'https://play5s-games.github.io',
  name: 'Play5s Developer Notes',
  brand: 'Play5s',
  published: '2026-11-27',
  updated: '2026-11-27',
  updatedLabel: '27 November 2026',
  home: 'https://play5s.com/',
};

const MAIN = 'https://play5s.com';
const A = (path, text) => `<a href="${MAIN}${path}">${text}</a>`;
const ext = (url, text) => `<a href="${url}" rel="noopener">${text}</a>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const code = (s) => `<pre><code>${esc(s.trim())}</code></pre>`;

// ---------------------------------------------------------------- home
export const HOME = {
  title: 'Play5s Release Log and Developer Notes',
  h1: 'Play5s release log and developer notes',
  meta: 'What changed on Play5s day by day, plus eleven technical notes on card faces, sound, chess, languages, solitaire, logic puzzles and backgammon.',
  ogLine: 'Release log and developer notes',
};

// ---------------------------------------------------------------- releases
export const RELEASES = {
  title: 'Play5s Release Log: Games and Languages by Day',
  h1: 'Play5s release log',
  meta: 'Every game, language and player-facing change on Play5s from 21 to 27 November 2026, newest day first, with the games added each day.',
  lede: `<strong>Play5s opened on 21 November 2026 with ten solitaire games and, in six days, grew to 51 open games in 11 languages.</strong> This log lists what players got each day: games, languages and the things you can see or tap. Entries run newest first.`,
  days: [
    {
      date: '2026-11-27', label: '27 November 2026', head: 'Play5s moves to its own address',
      items: [
        `Play5s now has its own main address, and ${A('/', 'the main site')} serves every game, language and category page.`,
        'The www address redirects to the main one, so old links keep working.',
        'Links to outside sources in the game articles, such as Wikipedia, now open in a new tab with a small box-and-arrow mark, so a game in progress stays where it is. Screen readers announce the new tab in the language of the page.',
      ],
    },
    {
      date: '2026-11-26', label: '26 November 2026', head: 'Search, and category pages built like game boxes',
      items: [
        '<strong>Search on every page.</strong> A find button sits in the header, and Ctrl+K (Cmd+K on a Mac) opens it. It also finds games by their other names, so typing patience finds Klondike, and the results are written in the page language.',
        '<strong>Category pages redesigned.</strong> Solitaire, card games, puzzles and board games now show each game as a box with its screenshot, how many seats it has and which modes it offers, plus a filter.',
        'Crazy Eights explains the Mau-Mau and Makao rule sets in nine languages.',
      ],
    },
    {
      date: '2026-11-25', label: '25 November 2026', head: 'Readable cards on phones, and a settings panel',
      items: [
        `<strong>New card faces on small screens.</strong> Cards drawn only 31 to 50 pixels wide now show a large rank, the suit at the edge, the standard pip layout and real court figures. The design is explained in <a href="/notes/playing-cards-readable-small-screens/">a developer note</a>.`,
        '<strong>Mau-Mau and Makao</strong> joined Crazy Eights as rule sets, with a call button and a rank box.',
        'A game language you chose now applies on every game, with a link that switches to the page that matches.',
      ],
    },
    {
      date: '2026-11-24', label: '24 November 2026', head: 'Sixteen new games and four category pages',
      items: [
        '<strong>New games:</strong> Bridge, Buraco, Burraco, Cassino, Chinchón, Go Fish, Guiñote, Long Nardy, Mus, Rummy 500, Tarot, Tranca, Tressette, Tute, War and Whist.',
        '<strong>Category pages:</strong> Solitaire, Card games, Puzzle games and Board games each got a page in all 11 languages.',
        '<strong>New header and footer.</strong> One row of line icons, a Games menu that opens as a sheet on phones, and a footer with columns for each family. Every family has hand-drawn icons.',
        '<strong>Home page rebuilt:</strong> ten featured games, capped shelves for each family and an A to Z list.',
        '<strong>Settings gear.</strong> The speaker button became a settings panel with sound effects, music and the game language, so a game can be played in a language other than the page around it.',
        'Bridge offers Easy, Normal and Hard computer levels. Buraco and Tranca share one meld engine with their own rules. Tressette has a majolica table border.',
        'Phone fixes: the draw buttons in Chinchón fit at 320 pixels, the Mus controls stay between the side seats on phones, and game start screens read light on dark in four games.',
      ],
    },
    {
      date: '2026-11-23', label: '23 November 2026', head: 'Chess, backgammon and ten more table games',
      items: [
        `<strong>Chess</strong> opened with a wooden board, an original piece set, tap, drag and keyboard moves and six computer levels. The way the computer thinks is described in <a href="/notes/chess-engine-browser-tab-node-budget/">a developer note</a>.`,
        '<strong>Also new:</strong> Backgammon, Tic Tac Toe, Gomoku with four rule sets, Durak, Scopa, Briscola, Skat, Belote, Truco, Hanafuda (Koi-Koi) and Daifugo with five official rule sets.',
        'Phone boards were enlarged: chess and backgammon use the full width, and the buttons in win panels are at least 40 pixels tall.',
      ],
    },
    {
      date: '2026-11-22', label: '22 November 2026', head: 'Ten languages and thirteen more games',
      items: [
        '<strong>Languages:</strong> Japanese, Portuguese, Polish, French, Russian, German, Spanish, Italian, Korean and Swedish joined English, 20 games each on the first day. Game screens, buttons, hints and screenshots use the native wording.',
        '<strong>New games:</strong> 2048, Block Puzzle, Crazy Eights, Cribbage, Euchre, Gin Rummy, Hearts, Mahjong Solitaire, Minesweeper, Nonogram, Pinochle, Spades and Sudoku.',
        `Mahjong Solitaire has four solvable layouts, and a nine-column Tower layout is the default on portrait phones. Sudoku has five technique levels. The Japanese and Korean pages use their own fonts and line breaking, which <a href="/notes/one-game-page-eleven-languages/">a developer note</a> explains.`,
        'Back-to-top button on every page, and a language suggestion that never moves the game. Hearts, Spades, Euchre, Gin Rummy and Cribbage got layouts for phones held sideways.',
        'Page text uses a plain zero, so 104 cards no longer reads as 1Ø4 cards.',
      ],
    },
    {
      date: '2026-11-21', label: '21 November 2026', head: 'Play5s opens with ten solitaire games',
      items: [
        '<strong>First games:</strong> Klondike, Spider Solitaire, FreeCell, Yukon, Scorpion, Spiderette, Forty Thieves, Pyramid, TriPeaks and Golf. No download, no account.',
        '<strong>A table for each game.</strong> Klondike is green baize, Spider a night-purple table with a web in the corner, Scorpion warm desert sand, Pyramid sandstone, Yukon pale ice. Each has a dark-theme version.',
        '<strong>Sound</strong> is made in the browser as you play: a paper snap for a flipped card, a small bell when a card goes home, a fanfare for a win. The optional music loop stays off until you switch it on.',
        'Pages for About, Contact, Privacy and Terms went live on the same day.',
      ],
    },
  ],
  tableLead: `Games open in each language on 27 November 2026. English has every game; each other language lives under its own path, such as ${A('/ru/', 'play5s.com/ru/')}, and keeps adding its own versions.`,
  perLang: [
    ['English', 51], ['Spanish', 28], ['French', 27], ['Italian', 27], ['German', 26], ['Japanese', 26],
    ['Polish', 26], ['Portuguese', 26], ['Russian', 26], ['Swedish', 24], ['Korean', 23],
  ],
};

// ---------------------------------------------------------------- notes
export const NOTES = [
  // ------------------------------------------------------------ 1 cards
  {
    slug: 'playing-cards-readable-small-screens',
    short: 'Cards at 31 pixels',
    title: 'Playing Cards That Stay Readable at 31 Pixels Wide',
    h1: 'Playing Cards That Stay Readable at 31 Pixels Wide',
    meta: 'How Play5s redraws card faces for phones: a compact layer for the strip that stays visible, one shared pip table, and a fix for duplicate SVG ids.',
    blurb: 'A second, compact drawing inside every card face, and the duplicate-id bug that hid court figures.',
    figure: 'cards',
    figureAlt: 'Diagram of a compact playing card face with a top strip for rank and suit, an edge suit, and example solitaire column and fanned hand showing only those zones',
    caption: 'The compact face on a 100 by 140 unit card. Yellow: the strip a solitaire column leaves visible. Blue: the edge a fanned hand leaves visible. The rest is the normal face, drawn smaller.',
    lede: `<strong>A card face drawn for a desktop table turns to noise once the card is only 31 pixels wide.</strong> Play5s draws a second, compact layer inside every face: the rank and suit sit in the strip that always stays visible, the standard pip layout shrinks into the body, and court figures are drawn once and reused. Duplicate SVG ids were the one trap.`,
    scope: 'This note covers the French-suited faces shared by 30 Play5s card games.',
    sections: [
      {
        id: 'why-fail', h2: 'Why does a normal card face fail at 31 pixels?',
        html: `
<p>Our smallest cards are small. In our own layout measurements on 25 November 2026, the cards in a Spider Solitaire column on a 360 by 640 phone are 31 pixels wide. Klondike gets 45 pixels on the same screen and 50 on a 390 by 844 one, and the computer's hand in Crazy Eights drops to 27.</p>
<p>A full face carries a lot. Wikipedia's article on the ${ext('https://en.wikipedia.org/wiki/Standard_52-card_deck', 'standard 52-card deck')} describes it: a pip card shows as many suit symbols as its number, plus a numeral in at least two corners, and the king, queen and jack carry reversible figures. Shrink that to 31 pixels and the pips become dots, a figure becomes a smear, and the rank is about the size of a full stop.</p>
<p>Our first phone face avoided the mess by dropping almost everything: one big letter, one small suit in the corner and one big suit in the middle. It was legible, but a seven and an eight differed only by a letter, and a jack, queen and king were three letters on a blank card. Players could read them. They could not feel the cards.</p>`,
      },
      {
        id: 'visible', h2: 'How much of a card does the player actually see?',
        html: `
<p>Cards are rarely seen whole. Two situations decide what a compact face must show.</p>
<p>In a solitaire column each card is covered by the next, so only a top strip stays visible. Depending on the game that strip is 26 to 36 percent of the card height, which on our 140-unit face is everything above about y 50. In a hand fanned sideways, such as Hearts at 390 pixels, about 44 percent of the width shows: the left edge.</p>
<p>So the strip holds the rank on the left and the suit on the right, and nothing else is allowed to reach into it. No half-cut pip, no frame edge peeking out under the rank. The fanned hand needs its own answer: the suit is printed a second time on the left edge, under the rank, because nothing of the right corner shows there.</p>
<p>Printed packs went through the same change. Wikipedia's ${ext('https://en.wikipedia.org/wiki/Playing_card', 'playing card')} article says packs with corner and edge indices let players hold their cards close together in a fan with one hand, instead of the two hands used before. A phone screen is that one-handed fan again, with fewer pixels.</p>`,
      },
      {
        id: 'compact', h2: 'What does the compact face contain?',
        html: `
<p>We made two mock-ups and reviewed them at phone size. Design A put a double index on the left; design B was a symmetrical, compact face. In a hand of cards B was hard to tell apart, so A won, and a second round of polish produced the face described here. All numbers below are in the 100 by 140 units of the SVG view box.</p>
<ul>
<li>The rank is set at x 6 with its baseline at y 34, in the strip.</li>
<li>The suit pip sits at (82, 19), size 20, also in the strip.</li>
<li>The suit repeats at (17, 59), size 18, just below the strip, for fanned hands.</li>
<li>The body is the normal face, drawn smaller and centred at x 60.</li>
</ul>
<p>The body reuses the same pip table as the large face rather than a second set of positions. Only a few constants change:</p>
${code(`const SM = { suitY: 59, cx: 60, px: 0.95, pipY: 98.5, py: 0.8,
             pip: 16, artY: 94, court: 0.79 };

// the same standard layout, squeezed 5% sideways and 20% vertically
body = PIPS[rank].map(([x, y, flip]) =>
  pip(suit, SM.cx + (x - 50) * SM.px, SM.pipY + (y - 70) * SM.py, SM.pip, flip));`)}
<p>The court figures are the double-ended artwork of the large face, scaled to 0.79 and kept below the strip. The first row of pips starts lower than the edge suit on purpose. When both sat at the same height the edge suit lined up with the first row and read as one more pip, which is how a seven of clubs looked like an eight in an early build and a ten of diamonds like an eleven.</p>`,
      },
      {
        id: 'layers', h2: 'How does one SVG hold two faces?',
        html: `
<p>Each face is one SVG with two groups inside it, <code>kl-big</code> for the large drawing and <code>kl-small</code> for the compact one. CSS shows exactly one of them:</p>
${code(`.kl-small { display: none; }
.kl-board.is-small .kl-big   { display: none; }
.kl-board.is-small .kl-small { display: inline; }`)}
<p>Every game measures its card width after layout and puts <code>is-small</code> on the board when the width is under 66 pixels (62 in Briscola and Durak). Italian and Spanish decks have a single drawing that works at every size, so they were left alone. One class on one element flips every card at once, so a resize never redraws a face.</p>
<p>The cost is markup. The strings for all 52 faces grew from 264,391 to 302,376 characters, 14 percent, because the compact layer repeats the pips. Court figures cost only about one percent more, thanks to the next trick.</p>`,
      },
      {
        id: 'ids', h2: 'What went wrong with duplicate ids?',
        html: `
<p>A court figure carries gradients, a pattern and a clip path, all referenced by id. To avoid doubling the markup, a figure is drawn once inside <code>&lt;defs&gt;</code> and placed with <code>&lt;use&gt;</code> in both layers. Mozilla's reference for ${ext('https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use', '<code>&lt;use&gt;</code>')} describes how it clones an element by reference.</p>
<p>The trap is that an id has to be unique. The HTML Standard says the value of an id attribute must be unique amongst all the IDs in the element's tree, and a card page breaks that easily: Spider can deal two decks, Rummy 500 draws melds, and one card can appear twice.</p>
<p>On Chromium 156, on 25 November 2026, two SVGs on one page used the same gradient id and the first was <code>display:none</code>. The second drew nothing: its <code>&lt;use&gt;</code> and its <code>fill="url(#...)"</code> resolved to the hidden copy. Face-down cards keep a hidden face, so this happens in ordinary play.</p>
<p>The fix is boring on purpose. Every time a court figure is drawn it gets a new id made from the card and a counter in base 36, such as <code>k37-1a</code>. We also stopped caching a face string and reusing it for a second card, which Spider had been doing. The same bug had been hiding in the large face for a while, with fixed ids per card, whenever a card showed up twice.</p>`,
      },
      {
        id: 'checks', h2: 'What did we check before shipping it?',
        html: `
<p>Thirty games share this face. We captured every one at 360 by 640, 390 by 844, 768 by 1024 and 1440 by 900, 120 screenshots in all, and looked at them: no sideways scroll, no script errors, and no duplicate id on the pages that mix decks, namely Spider, Klondike, Buraco, Pinochle, Rummy 500 and Tarot. Twelve per-game fit tests passed, and a page-level test visited every page in every language at 320, 390 and 1440 pixels. Finally, a side-by-side of seven games, the old face on top and the new one below, was reviewed by eye.</p>
<p>You can see the result in the ${A('/card-games/', 'card games on Play5s')}, on any phone narrow enough to trigger it.</p>`,
      },
    ],
    sources: [
      ['Wikipedia, Standard 52-card deck', 'https://en.wikipedia.org/wiki/Standard_52-card_deck', 'last modified 14 November 2026: pip cards, numerals in corners'],
      ['Wikipedia, Playing card', 'https://en.wikipedia.org/wiki/Playing_card', 'last modified 23 November 2026: corner and edge indices and the one-handed fan'],
      ['WHATWG, HTML Standard, the id attribute', 'https://html.spec.whatwg.org/multipage/dom.html#the-id-attribute', 'updated 26 November 2026'],
      ['MDN, SVG use element', 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use', 'last modified 14 August 2026'],
      ['MDN, SVG defs element', 'https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/defs', 'last modified 6 June 2025'],
      ['Play5s layout measurements and test runs', null, '25 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 2 sound
  {
    slug: 'game-sound-without-audio-files',
    short: 'Sound without files',
    title: 'Browser Game Sound Without Audio Files: Web Audio Recipes',
    h1: 'Browser Game Sound Without Audio Files: Web Audio Recipes',
    meta: 'How Play5s makes every card game effect with the Web Audio API and draws each table from CSS variables and tiny inline SVG, with no sample or image files.',
    blurb: 'Effects built from tones and filtered noise, a limiter that keeps fast play civil, and tables drawn from CSS variables.',
    figure: 'sound',
    figureAlt: 'Signal chain diagram: oscillator or noise buffer through filter and gain envelope into a master gain and a compressor, with a small plot of a tone envelope',
    caption: 'The path every effect takes. A tone or a burst of filtered noise gets its own envelope, then shares one master gain and one compressor.',
    lede: `<strong>Every Play5s card game effect is generated in the browser with the Web Audio API: a tone with an envelope, a burst of filtered noise and a limiter, and no sample file is downloaded or licensed.</strong> The audio context waits for the player's first tap or key, repeats get quieter instead of stacking, and the table colours and patterns come from CSS variables and small inline SVG, also without image files.`,
    scope: 'This note covers the shared sound module and table backgrounds of the Play5s card games.',
    sections: [
      {
        id: 'why', h2: 'Why generate effects instead of shipping files?',
        html: `
<p>A sound file is bytes to download, a licence to track and a decode step before the first play. A card game needs eleven small sounds, each a fraction of a second long, and a recipe for one is a few lines of code. Each effect here lasts under 400 milliseconds, except the win fanfare at about 1.2 seconds.</p>
<p>The one real audio file is an optional music loop under a CC0 public domain dedication. It is fetched only the first time a player switches music on, and music is off until then. Effects are on by default and the choice is remembered in the browser.</p>`,
      },
      {
        id: 'blocks', h2: 'What are the two building blocks?',
        html: `
<p>Almost everything is built from a tone and a burst of noise.</p>
<p>A <strong>tone</strong> is an oscillator, a sine, triangle or square wave, run through a gain node that shapes its loudness. MDN's ${ext('https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode', 'OscillatorNode')} page lists the waveforms. The envelope is a quick attack and an exponential decay. An exponential ramp cannot start from zero, so the gain starts at 0.0001, a detail that cost us a silent effect once.</p>
<p>A <strong>noise burst</strong> makes the paper sounds. The Web Audio API has no noise generator, so the module fills a half-second mono buffer with random samples once, as MDN's ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques', 'advanced techniques')} guide shows, and plays slices of it through a band-pass filter. Each play starts at a random offset inside the buffer, so two flips in a row never sound identical.</p>
${code(`tone(freq, t, dur, { type = 'sine', gain = 0.15, to, attack = 0.004 }) {
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(out);
  osc.start(t); osc.stop(t + dur + 0.02);
}

noise(t, dur, { freq = 1500, to, q = 1, gain = 0.3 }) {
  // noiseBuf: 0.5 s of Math.random() * 2 - 1, built on first use
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = noiseBuf;
  f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  /* same gain envelope as tone() */
  src.connect(f).connect(g).connect(out);
  src.start(t, Math.random() * 0.4); src.stop(t + dur + 0.02);
}`)}`,
      },
      {
        id: 'recipes', h2: 'What does a card sound like in code?',
        html: `
<p>An effect is one function that schedules a few nodes from a start time. Eleven names are shared by every card game (flip, place, lift, bad, deal, found, run, undo, hint, stuck, win), and a game may add one or two of its own or replace a shared one, as Golf does for its win.</p>
<table>
<caption>Five of the shared recipes</caption>
<thead><tr><th scope="col">Name</th><th scope="col">Heard when</th><th scope="col">Built from</th></tr></thead>
<tbody>
<tr><th scope="row">flip</th><td>A face-down card turns up</td><td>50 ms of noise around 3.2 kHz plus a 30 ms triangle at 1.4 kHz</td></tr>
<tr><th scope="row">place</th><td>A card is laid down</td><td>70 ms of noise around 1.3 kHz plus a sine sliding from 170 to 120 Hz</td></tr>
<tr><th scope="row">bad</th><td>A move is not allowed</td><td>Two falling triangle tones, a dull double knock and never a buzzer</td></tr>
<tr><th scope="row">found</th><td>A card reaches its home pile</td><td>A small bell: 988 Hz with a quiet octave above it, and a click of noise</td></tr>
<tr><th scope="row">win</th><td>A game is won</td><td>C, E and G in turn, then a held C chord, about 1.2 seconds</td></tr>
</tbody>
</table>
<p>Games call <code>sfx('place')</code> from the moment the player does something and nowhere else. Loading a saved game, resizing the window or redrawing the table never play a sound.</p>`,
      },
      {
        id: 'autoplay', h2: 'When can the browser play sound?',
        html: `
<p>Not at page load. MDN's ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices', 'Web Audio best practices')} sum up the autoplay policy as: create or resume the context from inside a user gesture. The module takes that literally. It registers capturing listeners for the first <code>pointerdown</code> and <code>keydown</code> on the document, and only then creates the <code>AudioContext</code> and calls <code>resume()</code> inside the same handler. iOS keeps a context silent unless it is resumed inside the gesture.</p>
<p>Until that first tap or key, <code>sfx()</code> returns false and does nothing, which also covers a game that mounts while the tab is in the background. When the tab is hidden the module stops the music, suspends the context, and resumes both when the tab returns, using the ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API', 'Page Visibility API')}. The ${ext('https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay', 'autoplay guide')} explains why browsers hold a context back until the player has acted.</p>`,
      },
      {
        id: 'limiter', h2: 'How do you stop fast play from turning into noise?',
        html: `
<p>Autoplay, Finish and a fast keyboard can ask for dozens of effects a second. Four small rules keep that civil:</p>
<ul>
<li><strong>One shared limiter.</strong> Every effect goes through a master gain of 0.5 and a ${ext('https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode', 'DynamicsCompressorNode')} set to a threshold of minus 18 dB, a 12 dB knee, a 6:1 ratio, 3 ms attack and 150 ms release.</li>
<li><strong>Six voices at most.</strong> If six effects are still sounding, the newest request is dropped.</li>
<li><strong>The same effect cuts itself.</strong> A new <code>place</code> fades the previous <code>place</code> out with a 12 ms time constant, and the old voice stops counting against the six.</li>
<li><strong>Repeats get quieter.</strong> An effect repeated within 260 ms plays at 0.82 times the previous level, with a floor of 0.3, and after five quick repeats only every other one sounds.</li>
</ul>
<p>The unit test hands the module a fake browser, with storage, document, audio context, fetch and clock all injected, so these rules run in plain Node without a speaker.</p>`,
      },
      {
        id: 'felt', h2: 'How is the table drawn without image files?',
        html: `
<p>The same idea applies to the table. Every card game puts its look into variables on the game root: <code>--felt</code>, <code>--felt-2</code> and <code>--felt-3</code> are the centre, middle and edge of an elliptical light falloff, <code>--felt-pattern</code> is one decorative layer or none, <code>--felt-edge</code> is the frame behind the table, and <code>--slot-*</code> style the empty places where cards can go. A game sets its values once for the light theme and once for the dark one, in its own stylesheet, so one game's colours cannot leak into another's.</p>
<table>
<caption>Four table palettes, light theme (centre, middle, edge)</caption>
<thead><tr><th scope="col">Game</th><th scope="col">Colours</th><th scope="col">Motif</th></tr></thead>
<tbody>
<tr><th scope="row">Klondike</th><td>#1F7D4E, #17613D, #0F442A</td><td>Fibre grain, a faint pick and pan in a corner</td></tr>
<tr><th scope="row">Spider</th><td>#4B2F7A, #36205C, #1E1238</td><td>A web from the top corner and a small spider</td></tr>
<tr><th scope="row">Scorpion</th><td>#DDB66A, #C79D4E, #9C7634</td><td>Low dunes and scorpion tracks</td></tr>
<tr><th scope="row">Pyramid</th><td>#B9754A, #9A5C36, #6E3F22</td><td>Rows of stone blocks and a distant pyramid</td></tr>
</tbody>
</table>
<p>Each motif is one inline SVG under about 2 KB, set as a data URI. In a data URI the SVG uses single quotes and writes <code>#</code> as <code>%23</code>. The Klondike grain is an SVG <code>feTurbulence</code> filter, and the pick and pan are two paths. The rules we follow are simple: one motif with a clear theme per table, placed in a corner or on the edge and never under the main cards, low contrast, a fainter version for the dark theme, and nothing that could be mistaken for a card or an empty place. The light falloff itself is a plain ${ext('https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient', 'radial gradient')}.</p>`,
      },
      {
        id: 'cost', h2: 'What did the approach cost?',
        html: `
<p>Audio bytes: none. Table art: a few hundred bytes to 2 KB per game. The costs are elsewhere. Synthesised effects sound like toys, which is why they are short and soft by design. Changing a table's colours means retaking the article screenshots so the page does not describe a green table beside a purple one. And every call site has to resist the urge to play a sound when the game merely redraws.</p>
<p>The reward is that adding a game costs four small jobs: call <code>sfx()</code> at the right events, place the settings button, declare two palettes, and retake the screenshots. You can hear the result in any game on ${A('/', 'Play5s')}.</p>`,
      },
    ],
    sources: [
      ['MDN, Web Audio API advanced techniques', 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Advanced_techniques', 'last modified 27 October 2026'],
      ['MDN, Web Audio API best practices', 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices', 'last modified 27 August 2026'],
      ['MDN, Autoplay guide for media and Web Audio APIs', 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay', 'last modified 10 September 2026'],
      ['MDN, OscillatorNode', 'https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode', 'last modified 28 September 2026'],
      ['MDN, AudioParam.exponentialRampToValueAtTime()', 'https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/exponentialRampToValueAtTime', 'last modified 26 July 2024'],
      ['MDN, DynamicsCompressorNode', 'https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode', 'last modified 17 May 2026'],
      ['MDN, BiquadFilterNode', 'https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode', 'last modified 23 June 2025'],
      ['MDN, Page Visibility API', 'https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API', 'last modified 30 December 2025'],
      ['MDN, radial-gradient()', 'https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient', 'last modified 19 November 2026'],
    ],
  },

  // ------------------------------------------------------------ 3 chess
  {
    slug: 'chess-engine-browser-tab-node-budget',
    short: 'A chess engine in a tab',
    title: 'A Chess Engine in a Browser Tab: Node Budgets, Not Clocks',
    h1: 'A Chess Engine in a Browser Tab: Node Budgets, Not Clocks',
    meta: 'How the Play5s chess opponent thinks in a Web Worker: a 0x88 board, alpha-beta search with quiescence, and a fixed node budget per level instead of a timer.',
    blurb: 'Six levels defined by node counts, a board that fits in typed arrays, and why a timer would have been the wrong stop.',
    figure: 'chess',
    figureAlt: 'Bar diagram of iterative deepening: nested bars for depths 1 to 5 fit inside a node budget line, and the depth 6 bar crosses it and is discarded',
    caption: 'Iterative deepening under a node budget. Depths 1 to 5 finish inside the budget; depth 6 would cross it, so that iteration is thrown away and the move from depth 5 is played.',
    lede: `<strong>The Play5s chess opponent runs in the player's own browser, and each of its six levels is limited by a number of search nodes rather than a number of seconds.</strong> A level then plays at the same strength on a phone and on a desktop: a slow device takes longer instead of playing weaker. It uses a 0x88 board, alpha-beta search with quiescence and a transposition table, runs in a Web Worker so the board keeps moving, and plays its weaker levels weak on purpose.`,
    scope: 'This note covers only the computer player that runs in the page.',
    sections: [
      {
        id: 'nodes', h2: 'Why count nodes instead of seconds?',
        html: `
<p>The usual way to stop a chess search is a clock. The ${ext('https://www.chessprogramming.org/Time_Management', 'time management')} page of the Chess Programming Wiki describes the clock-driven designs engines use against each other. They are right for a match with a time control, and the wrong tool for a game that runs on a tablet in one household and a desktop in the next.</p>
<p>With a clock, the depth a search reaches depends on the device, on other tabs, and on whether the browser throttled the page a moment ago. The same level would be strong on a fast desktop and weak on an old phone, and a player who switched devices would meet a different opponent under the same name. With a node count, the amount of search is fixed by the level. A phone takes longer to reach the answer than a desktop, but it searches just as much, so level 4 means the same thing everywhere.</p>
<p>A level therefore has two limits: a deepest iteration and a node budget. Every call to the search or the capture-only search counts as a node, and once the count passes the budget the search sets a flag and unwinds.</p>`,
      },
      {
        id: 'board', h2: 'How is the board represented?',
        html: `
<p>The board is a 0x88 array. The ${ext('https://www.chessprogramming.org/0x88', '0x88 representation')} gives each square a number of rank times 16 plus file, so a1 is 0 and h8 is 119. The second nibble of every index is a gap that doubles as a guard: a move that steps off the board lands on a number with a bit set in <code>0x88</code>, and one bitwise test rejects it.</p>
<p>Moves are plain integers, with the origin square in the low bits, the target above it, then promotion and flag bits:</p>
${code(`// move = from | to << 7 | promo << 14 | flags << 17
const F_CAP = 1, F_EP = 2, F_CASTLE = 4, F_DOUBLE = 8;`)}
<p>Nothing is allocated in the hot loop. Making a move pushes one record of 13 integers onto a preallocated <code>Int32Array</code> undo stack, and unmaking pops it. A Zobrist hash is kept in two 32-bit halves, and the positional part of the evaluation is added and subtracted during make and unmake, so evaluating a position is a constant-time read instead of a scan of 64 squares. The generator produces pseudo-legal moves and a quick test removes those that leave the king attacked, a check that looks only along rays from the king through the square just vacated.</p>`,
      },
      {
        id: 'search', h2: 'What does the search do?',
        html: `
<p>It is a textbook design, assembled from pages of the Chess Programming Wiki:</p>
<ul>
<li><strong>Negamax with alpha-beta pruning</strong>, searched with a null window after the first root move and re-searched only when a move beats the best score so far. See ${ext('https://www.chessprogramming.org/Alpha-Beta', 'alpha-beta')}.</li>
<li><strong>Iterative deepening.</strong> The search runs depth 1, then 2, and so on, and the best move of the last finished depth is always available. See ${ext('https://www.chessprogramming.org/Iterative_Deepening', 'iterative deepening')}.</li>
<li><strong>Quiescence.</strong> At the horizon the search keeps trying captures until the position is quiet, which avoids judging a position right after a queen takes a pawn that is defended. See ${ext('https://www.chessprogramming.org/Quiescence_Search', 'quiescence search')}.</li>
<li><strong>A transposition table</strong> of 2 to the power 17 entries in typed arrays, so about 2.3 MB. Instead of clearing it before every search, each entry carries a generation stamp and only counts for the search that wrote it. See ${ext('https://www.chessprogramming.org/Transposition_Table', 'transposition table')}.</li>
<li><strong>Move ordering</strong> by the table move, then captures ranked by ${ext('https://www.chessprogramming.org/MVV-LVA', 'most valuable victim, least valuable attacker')}, then two ${ext('https://www.chessprogramming.org/Killer_Heuristic', 'killer moves')} per ply.</li>
<li><strong>Evaluation</strong> with Tomasz Michniewski's ${ext('https://www.chessprogramming.org/Simplified_Evaluation_Function', 'Simplified Evaluation Function')}: material and piece-square tables, with the king's table blended from middlegame to endgame by game phase. A bishop-pair bonus and a "mop-up" term that herds a lone king toward the edge help the engine actually finish a won ending.</li>
</ul>
<p>The budget check sits at the top of both the main search and quiescence:</p>
${code(`nodes++;
if (nodes > budget) { aborted = true; return 0; }

// at the root, after each iteration:
if (aborted) break;          // the unfinished iteration is thrown away
bestMove = roots[bm];        // otherwise keep the deepest finished result`)}
<p>Because iterations are nested, a search that runs out of budget during depth 6 simply plays the move from depth 5. A forced mate found early ends the loop too, since a deeper search cannot change it.</p>`,
      },
      {
        id: 'levels', h2: 'How do the six levels differ?',
        html: `
<p>A level is a row of five numbers.</p>
<table>
<caption>The six computer levels</caption>
<thead><tr><th scope="col">Level</th><th scope="col">Deepest iteration</th><th scope="col">Node budget</th><th scope="col">Random bonus per move</th><th scope="col">Chance of a slip</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>1</td><td>1,500</td><td>up to 1.5 pawns</td><td>30%</td></tr>
<tr><th scope="row">2</th><td>2</td><td>4,000</td><td>up to 0.7 pawns</td><td>15%</td></tr>
<tr><th scope="row">3</th><td>3</td><td>8,000</td><td>up to 0.35 pawns</td><td>7%</td></tr>
<tr><th scope="row">4</th><td>4</td><td>40,000</td><td>up to 0.18 pawns</td><td>2%</td></tr>
<tr><th scope="row">5</th><td>5</td><td>120,000</td><td>up to 0.08 pawns</td><td>none</td></tr>
<tr><th scope="row">6</th><td>7</td><td>300,000</td><td>up to 0.03 pawns</td><td>none</td></tr>
</tbody>
</table>
<p>Strength is only part of it. The low levels are weak on purpose, and in a human way. Each root move gets a random bonus before the best is chosen, so the computer does not repeat itself and sometimes prefers an inferior move. A slip is a deliberate mistake: a clearly worse move picked after a quick look at the captures that follow, such as leaving a piece hanging. The slip code refuses any move that allows mate in one, because a beginner who hangs a bishop is believable and one who walks into a one-move mate is not.</p>
<p>All levels open the way a person would. A table of 40 common opening lines answers the first moves before any search happens. The Hint button uses its own level, depth 6 and 120,000 nodes with no random bonus, so a hint is the same careful search every time.</p>`,
      },
      {
        id: 'worker', h2: 'How does it stay off the main thread?',
        html: `
<p>Thinking happens in a Web Worker, so the board keeps animating while the search runs. MDN's ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers', 'guide to Web Workers')} covers the mechanics. The page hands the current game to the worker. The worker thinks and answers with one move in UCI notation such as <code>e2e4</code>.</p>
<p>The page is written to survive losing the worker. If the worker cannot be created, or its <code>onerror</code> fires, the pending replies are answered with nothing and the page thinks for itself on the main thread after a 30 ms pause, long enough for the "Thinking" label to paint. Chess is slower that way, but never stuck.</p>`,
      },
      {
        id: 'perft', h2: 'How do we know the move generator is right?',
        html: `
<p>With perft, the standard test for a move generator. Perft counts the leaf positions reachable in a given number of moves, and the ${ext('https://www.chessprogramming.org/Perft_Results', 'Perft Results')} page lists the accepted numbers. From the starting position the count is 20 at depth 1, 8,902 at depth 3 and 197,281 at depth 4. Our tests run six standard positions, including the awkward ones full of castling, en passant and promotion, and compare against those published counts. One wrong move generated, or one right move missed, shows up as a different total.</p>
<p>Perft proves the rules, not the playing strength. For the engine itself we run self-play as a sanity check: level 3 beat level 1 in six of six games, and level 5 beat level 3 in six of six. That is a check that the dial turns the right way, not a rating, and we do not publish a rating.</p>`,
      },
      {
        id: 'limits', h2: 'What are the limits?',
        html: `
<p>On a busy development machine the search runs at roughly two million nodes per second in Node, so the 300,000-node budget of level 6 is a fraction of a second there. Phones are slower, and that is the point of counting nodes: they take longer and still search just as deep. The table memory is fixed at about 2.3 MB, which is why the engine does not grow with the length of a game.</p>
<p>It is not Stockfish and does not try to be. The target is an opponent whose six levels feel different and that keeps the page responsive while it thinks. If you want to see the levels, pick a different one in the ${A('/board-games/', 'board games on Play5s')} and play ten moves.</p>`,
      },
    ],
    sources: [
      ['Chess Programming Wiki, 0x88', 'https://www.chessprogramming.org/0x88', 'read 27 November 2026 (the wiki is currently a read-only recovery copy)'],
      ['Chess Programming Wiki, Alpha-Beta', 'https://www.chessprogramming.org/Alpha-Beta', 'read 27 November 2026'],
      ['Chess Programming Wiki, Quiescence Search', 'https://www.chessprogramming.org/Quiescence_Search', 'read 27 November 2026'],
      ['Chess Programming Wiki, Transposition Table', 'https://www.chessprogramming.org/Transposition_Table', 'read 27 November 2026'],
      ['Chess Programming Wiki, Iterative Deepening', 'https://www.chessprogramming.org/Iterative_Deepening', 'read 27 November 2026'],
      ['Chess Programming Wiki, MVV-LVA and Killer Heuristic', 'https://www.chessprogramming.org/MVV-LVA', 'read 27 November 2026'],
      ['Chess Programming Wiki, Simplified Evaluation Function', 'https://www.chessprogramming.org/Simplified_Evaluation_Function', 'read 27 November 2026'],
      ['Chess Programming Wiki, Perft Results', 'https://www.chessprogramming.org/Perft_Results', 'read 27 November 2026'],
      ['Chess Programming Wiki, Time Management', 'https://www.chessprogramming.org/Time_Management', 'read 27 November 2026'],
      ['MDN, Using Web Workers', 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers', 'last modified 27 August 2026'],
    ],
  },

  // ------------------------------------------------------------ 4 i18n
  {
    slug: 'one-game-page-eleven-languages',
    short: 'One page, 11 languages',
    title: 'One Game Page, 11 Languages: Fonts, Plurals and Button Fit',
    h1: 'One Game Page, 11 Languages: Fonts, Plurals and Button Fit',
    meta: 'How a single Play5s game page handles 11 languages: per-language font stacks, line breaking for Japanese and Korean, plural rules, and buttons that fit.',
    blurb: 'Font stacks that follow html lang, Intl.PluralRules instead of if statements, and a control bar that measures itself.',
    figure: 'i18n',
    figureAlt: 'Four rows of a game control bar shrinking step by step as labels get longer, from full labels to icon-only buttons and a smaller mode label',
    caption: 'The control bar fits itself one step at a time: icon-only Undo and Hint, then New and Finish, then tighter spacing, then a smaller mode label. English at its tuned sizes needs no step.',
    lede: `<strong>Each Play5s game page ships in 11 languages from one codebase, and three things keep it from breaking.</strong> Language-specific CSS swaps the font stack and line-breaking rules for Japanese, Korean and Russian. Plural forms come from <code>Intl.PluralRules</code>, not hand-written conditions. And the control bar is measured after fonts load, then shrunk step by step until the longest translation fits. English never changes.`,
    scope: 'This note covers how a game screen is displayed in each language, not how pages are written.',
    sections: [
      {
        id: 'fonts', h2: 'How does the page choose a font for each language?',
        html: `
<p>The self-hosted fonts cover Latin text only: Atkinson Hyperlegible for reading and Bungee for signs and buttons. Japanese, Korean and Russian pages would show missing glyphs or an arbitrary fallback, so they take over with system stacks. The page defines two custom properties, one for reading text and one for signs, and redefines them per language with the <code>:lang()</code> selector:</p>
${code(`/* shortened: the real stacks list a few more system fonts */
html:lang(ja) { --read: "Atkinson Hyperlegible", "Hiragino Sans", "Yu Gothic UI", Meiryo, "Noto Sans JP", system-ui, sans-serif;
                --sign: "Hiragino Sans", "Yu Gothic UI", Meiryo, "Noto Sans JP", system-ui, sans-serif; }
html:lang(ko) { --read: "Atkinson Hyperlegible", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif; }
html:lang(ru) { --read: "Atkinson Hyperlegible", system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif; }`)}
<p>The Latin face stays first in the reading stack, so digits and Latin names look the same everywhere, and the browser falls through to a system font for each character the web font lacks. The sign face is replaced outright, since Bungee has no kana, hangul or Cyrillic and a heavy sans from the system is a better partner than a half-covered display font. A game screen can be shown in a different language than the page around it, so the same rules are repeated for the stage element.</p>
<p>Two smaller font details. Atkinson draws its zero with a slash, and in running text it made "104 cards" read as "1Ø4 cards". A one-glyph face called P5 Zero, limited to the zero character with <code>unicode-range</code>, is placed first in the page text stack, while the game screens keep the slashed zero. And while a web font loads, a system face scaled with ${ext('https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/size-adjust', '<code>size-adjust</code>')} to the web font's width stands in, so the swap does not re-wrap a paragraph.</p>`,
      },
      {
        id: 'breaking', h2: 'How do Japanese and Korean text break lines?',
        html: `
<p>Japanese and Korean do not rely on spaces the way English does, so the defaults need help. Two rules sit on the root element:</p>
${code(`html:lang(ko) { word-break: keep-all; overflow-wrap: anywhere; }
html:lang(ja) { line-break: strict; word-break: auto-phrase; overflow-wrap: anywhere; }`)}
<p>MDN's page for ${ext('https://developer.mozilla.org/en-US/docs/Web/CSS/word-break', '<code>word-break</code>')} says <code>keep-all</code> stops word breaks inside Chinese, Japanese and Korean text, which keeps a Korean word such as 무료 whole. <code>auto-phrase</code> adds language-specific analysis so breaks avoid the middle of a natural phrase. MDN still marks it experimental, so a browser without it just ignores the declaration and behaves as <code>normal</code>. For ${ext('https://developer.mozilla.org/en-US/docs/Web/CSS/line-break', '<code>line-break</code>')}, <code>strict</code> applies the most stringent rules, which for Japanese keeps small kana from starting a line. The W3C's ${ext('https://www.w3.org/TR/jlreq/', 'Japanese')} and ${ext('https://www.w3.org/TR/klreq/', 'Korean')} layout requirements explain the reasons behind these rules.</p>
<p>${ext('https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap', '<code>overflow-wrap: anywhere</code>')} is the safety net for all languages. German and Swedish compounds, and game names in narrow boxes, wrap instead of widening the page. We left <code>hyphens: auto</code> off headings, because it would re-break English headings that fit.</p>`,
      },
      {
        id: 'plurals', h2: 'How do plural forms work in Russian, Japanese and Korean?',
        html: `
<p>English has two plural forms. Russian has three for whole numbers. The Unicode ${ext('https://www.unicode.org/cldr/charts/48/supplemental/language_plural_rules.html', 'CLDR plural rules')} define the categories per language: in Russian <em>one</em> covers 1, 21, 31, <em>few</em> covers 2 to 4 and 22 to 24, and <em>many</em> covers 0, 5 to 19 and 100. Japanese and Korean have only <em>other</em>.</p>
<p>Instead of writing conditions per language, dictionary strings carry a small subset of the ICU message format:</p>
${code(`en  "{n, plural, one {# move} other {# moves}}"
ru  "{n, plural, one {# ход} few {# хода} many {# ходов} other {# хода}}"
ja  "{n, plural, other {#手}}"`)}
<p>A 59-line module fills such a string. It substitutes <code>{name}</code> variables first, then for each plural block it asks ${ext('https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules', '<code>Intl.PluralRules</code>')} for the category of the number, with an exact <code>=0</code> branch checked before the category. Numbers are written as plain digits with no thousands separator, so the English text stays exactly as it was. The categories come from the browser's CLDR data, which is why the table of languages never appears in our code.</p>
<p>The dictionaries are checked at build time. Every language must hold every key, and a key must use the same variables everywhere, including variables inside plural branches, so a translator who drops <code>{n}</code> breaks the build with the file name and key in the error.</p>`,
      },
      {
        id: 'fit', h2: 'What happens when a translated button is longer?',
        html: `
<p>Labels change length by language. "Moves" becomes "Movimientos" in Spanish, a mode button reads "3 Durchgänge" in German and "Z zawijaniem" in Polish, and the same screen has to fit at 320 pixels. Fixed widths and guesses fail, so the page measures. A script on every game page looks at the control row and, while it overflows, adds one more step:</p>
<ol>
<li>Undo and Hint show only their icons, which narrow phones already did.</li>
<li>New and Finish do the same.</li>
<li>Gaps and padding tighten, and the mode button drops its icon.</li>
<li>The mode label shrinks, whole, in half-pixel steps down to 8 px. It is never cut.</li>
</ol>
${code(`const over = () => row.scrollWidth > row.clientWidth + 1
              || row.getBoundingClientRect().right > document.documentElement.clientWidth;
for (const k of ['kl-fit1', 'kl-fit2', 'kl-fit3']) { if (!over()) break; hud.classList.add(k); }
if (mode && over()) { hud.classList.add('kl-fit4'); /* then shrink the label to 8 px */ }`)}
<p>The statistic tiles (Time, Moves, Score, Best) have their own ladder. A long label shrinks to 8 px, then the tile drops its little clock icon, then the four tiles share the row by content instead of equally, and only as a last resort does a label end in an ellipsis, with the full word moved to the tile's title. The one-pixel tolerance matters: English "TIME" at 320 pixels spills a sub-pixel and must not count as a cut.</p>
<p>The fit runs again whenever something can change it: on resize through a ${ext('https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver', '<code>ResizeObserver</code>')}, when a button is shown or hidden or a label changes through a <code>MutationObserver</code>, and when ${ext('https://developer.mozilla.org/en-US/docs/Web/API/Document/fonts', '<code>document.fonts.ready</code>')} resolves, because a late font changes every width. The function only touches classes on the bar and one button's inline size, which are outside the observer's filter, so it cannot wake itself. English at the sizes it was tuned for never overflows, so it gets no step and keeps its original look.</p>`,
      },
      {
        id: 'list', h2: 'Where did the language list go?',
        html: `
<p>Not into the bar. A control bar with one more button cut the stat labels on 320 pixel phones, so the list of languages lives inside the settings panel that the gear button already opens, as a group of links, each written in its own language. A language the game page already exists in switches to that page, and the game can also be shown in a language without leaving the page.</p>
<p>To see the finished screens, open the games with ${A('/ja/', 'screens in Japanese')} or the same ones with ${A('/ko/', 'screens in Korean')} and pick one: the fonts, the line breaks and the plural forms in the counters are the ones described here.</p>`,
      },
      {
        id: 'tests', h2: 'How do we test it?',
        html: `
<p>A browser test opens every page that exists in each language and checks that the language attribute is right, that no English interface text remains on a translated game screen, and that internal links go to pages in the same language. It then measures every control label and stat tile at 320, 360, 390, 414 and 768 pixels and fails if one does not fit, and checks for sideways scrolling at 320, 390 and 1440 pixels. A second test sweeps the header across 11 languages and 21 widths: one row, fixed height, no overlap. The fit steps exist because those tests showed longer translations overflowing, and they also fixed a few English screens that had been cut at 414 and 320 pixels.</p>`,
      },
    ],
    sources: [
      ['Unicode CLDR, language plural rules (version 48)', 'https://www.unicode.org/cldr/charts/48/supplemental/language_plural_rules.html', 'chart modified 31 March 2026'],
      ['Unicode, UTS #35 Part 3: Numbers, plural rules', 'https://www.unicode.org/reports/tr35/tr35-numbers.html', 'modified 21 October 2026'],
      ['MDN, Intl.PluralRules', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules', 'last modified 13 November 2026'],
      ['MDN, word-break', 'https://developer.mozilla.org/en-US/docs/Web/CSS/word-break', 'last modified 23 November 2026'],
      ['MDN, line-break', 'https://developer.mozilla.org/en-US/docs/Web/CSS/line-break', 'last modified 11 August 2026'],
      ['MDN, overflow-wrap', 'https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap', 'last modified 21 July 2026'],
      ['MDN, :lang()', 'https://developer.mozilla.org/en-US/docs/Web/CSS/:lang', 'last modified 12 November 2026'],
      ['MDN, size-adjust', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/size-adjust', 'last modified 20 April 2026'],
      ['MDN, ResizeObserver', 'https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver', 'last modified 7 November 2025'],
      ['W3C, Requirements for Japanese Text Layout', 'https://www.w3.org/TR/jlreq/', 'published 11 August 2020'],
      ['W3C, Requirements for Hangul Text Layout and Typography', 'https://www.w3.org/TR/klreq/', 'published 21 March 2026'],
    ],
  },
];

NOTES.push(...MORE_NOTES);
