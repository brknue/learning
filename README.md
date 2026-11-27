# Learning

Small browser tools to learn things by practising. Live site: https://brknue.github.io/learning/

| Tool | What it teaches |
|---|---|
| [World Capitals](capitals/) | Capital of all 195 countries, by region; choose or type, forgiving spelling |
| [States & Provinces](states/) | Capitals of US states, Canadian provinces, German Länder, Australian and Indian states |
| [Language ID](languages/) | Tell 30 languages apart by sight or by ear (device voices), with the clue for each |
| [Writing Systems](writing/) | Greek, Cyrillic, Hebrew, Arabic, hiragana, katakana, hangul and Georgian, letter by letter, then words |
| [Morse Code](morse/) | Koch method by ear with Farnsworth timing, word copying, and a straight key you can send with |
| [Tooth Atlas](teeth/) | All 32 adult teeth on a clickable chart, in Universal, FDI and Palmer numbering |
| [Blackjack Trainer](blackjack/) | Basic strategy for your table rules, Hi-Lo/KO/Hi-Opt I counting, true count, Illustrious 18 + Fab 4, full table |
| [Poker Trainer](poker/) | Hand ranks, who wins, starting hands by seat, outs, odds, pot odds |
| [Chess Openings](chess/) | 12 main lines played against the book; it stops you at your first mistake |

Every quiz uses spaced repetition (things you miss come back sooner), has a test mode with "practise the misses", keyboard shortcuts, dark mode, and works on phones. No build step, no trackers, no third-party fonts: plain HTML, CSS and JavaScript. Progress is stored only in your browser's localStorage (keys start with `learning.`).

Inspired by the list of trainers at samplesize1.com/tools; all code and content here is written from scratch.

## Layout

- `index.html` + `tools.json` — the list page (GitHub Pages, branch `main`, root)
- `assets/kit.js`, `assets/kit.css` — shared stats bar, quiz engine, theme
- `assets/pairs.js` — quiz page for "A → B" facts (capitals, states)
- `assets/cards.js`, `assets/cards.css` — playing cards for blackjack and poker
- one folder per tool

## Add a tool

1. Make a folder with an `index.html` that loads `../assets/kit.css` and `../assets/kit.js` and sets `<body data-title="…">`.
2. Add it to `tools.json` and to the table above.
3. When you change a shared file, bump its `?v=` in the pages that load it.
