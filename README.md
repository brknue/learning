# Learning

35 small browser tools to learn things by practising. Live site: https://brknue.github.io/learning/

The home page has "CRB" top left and a language menu like plain: 20 built-in languages (`i18n.js` for the interface, `i18n-tools.js` for tool names and descriptions) plus any other language through Google Translate (only when a visitor picks one). The language is shared with the other CRB sites (`plain.lang` in `localStorage`). The tools themselves are in English.

Each tool is its own page (`https://brknue.github.io/learning/<tool>/`). On the home page, tap a tool for **Open**, **Download ZIP** (everything, works offline), **Download HTML** (one file you can open on any phone, tablet or computer) and **GitHub**.

| Topic | Tools |
|---|---|
| Anatomy | [Bone Atlas](bones/) · [Bone Landmarks](landmarks/) · [Brain Atlas](brain/) · [Heart Atlas](heart/) · [Joint Atlas](joints/) · [Lymph Atlas](lymph/) · [Muscle Atlas](muscles/) · [Nerve Atlas](nerves/) · [Organ Atlas](organs/) · [Tooth Atlas](teeth/) |
| Geography | [World Capitals](capitals/) · [World Countries](countries/) · [World Flags](flags/) · [States & Provinces](states/) |
| Nature | [Night Sky](nightsky/) · [Bird Sounds](birds/) · [Trees](trees/) · [Plants](plants/) · [Dog Breeds](dogs/) · [Animal Tracks](tracks/) |
| Languages | [Language ID](languages/) · [Accent Trainer](accents/) · [Writing Systems](writing/) · [Sign Language](signs/) |
| Science | [Periodic Table](elements/) |
| Skills | [Morse Code](morse/) · [Music Notes](notes/) · [Mental Maths](maths/) · [Fingerprint Trainer](fingerprint/) · [Engine Atlas](engine/) · [Car Brands](cars/) |
| Games | [Blackjack Trainer](blackjack/) · [Poker Trainer](poker/) · [Chess Openings](chess/) |
| Computing | [Code Atlas](code/) |

Every tool page has the same layout: a dark navy page with the tool's name and Accuracy / Time / Streak / Done at the top, the list of groups to study on the left, the question or diagram in the middle, and Settings on the right (Mode: Explore / Learn / Test, the tool's own options, Restart, Clean view, Preferences, Keys, How it works, Credits). Opening a tool asks "What would you like to do?". On phones and iPads in portrait the list becomes a row of chips and Settings opens from a button at the bottom. Preferences has a light theme and a bigger text size.

Every quiz has a learn mode with spaced repetition (what you miss comes back sooner), a test mode with "practise the misses", keyboard shortcuts,  and works on phones, iPads and computers (touch, pinch-zoom, no hover-only controls, inputs big enough that iOS does not zoom). No trackers, no third-party fonts, nothing loaded from other sites (one exception: Code Atlas loads Python, [Pyodide](https://pyodide.org), from cdn.jsdelivr.net the first time you run Python code). Progress is stored only in the browser (`localStorage` keys start with `learning.`).

Inspired by the list of trainers at samplesize1.com/tools; all code here is written from scratch.

## Content and credits

- **Map**: [Natural Earth](https://www.naturalearthdata.com/) 1:50m, public domain, via [world-atlas](https://github.com/topojson/world-atlas) (ISC). Drawn with [d3-geo](https://github.com/d3/d3-geo) and [topojson-client](https://github.com/topojson/topojson-client) (ISC) — see `assets/vendor/LICENSES.txt`.
- **Flags**: [flag-icons](https://github.com/lipis/flag-icons) (MIT) — `flags/svg/LICENSE-flag-icons.txt`.
- **Stars and constellations**: [d3-celestial](https://github.com/ofrohn/d3-celestial) data by Olaf Frohn (BSD-3-Clause) — `nightsky/LICENSE-d3-celestial.txt`.
- **3D anatomy** (Bone, Muscle, Brain, Heart and Organ Atlas): [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/), © The Database Center for Life Science, CC BY 4.0. Simplified and coloured for this site; drawn with our own small WebGL viewer (`assets/viewer3d.js`), no 3D library. The earlier 2D diagrams of these atlases are kept at `<tool>/2d/`.
- **Anatomy diagrams, photos, logos, hand signs and bird recordings**: Wikimedia Commons, public domain or Creative Commons. Every item names its author and licence on the page and links to the original file. Labels on the diagrams were hidden and replaced with numbered dots.
- **Drawn for this site**: tooth chart, engine, animal tracks, fingerprints (generated from a ridge-flow model; none are real prints), playing cards, chess board, periodic table, music staff, clefs, sharps and flats, piano keyboard.
- **Periodic Table**: element names and standard atomic weights from IUPAC (abridged values; [n] = mass number of the longest-lived isotope).
- **Music Notes**: the piano sound is synthesised in the browser (Web Audio), nothing is downloaded.
- **Accent Trainer** and **Language ID** "by ear" use the voices built into your device, so no recordings are downloaded.
- **Code Atlas**: Python in the browser by [Pyodide](https://github.com/pyodide/pyodide) (MPL-2.0), loaded from jsDelivr only when you run Python. Its own layout (not the shared quiz kit): 40 lessons in 6 modules, auto-graded challenges, a Python/JavaScript/HTML workspace and a cyber lab. Lessons and challenges live in `code/lessons.js`.
- Car logos are trademarks of their owners, shown only so you can learn to recognise them.

## Layout

- `index.html` — the home page; `tools.json` — the list of tools (edit this); `tools.js` — generated
- `assets/kit.js`, `kit.css` — shared stats bar, quiz engine (spaced repetition), theme, audio unlock for iOS
- `assets/viewer3d.js`, `assets/atlas3d.js` — the 3D viewer and 3D atlas quizzes; each 3D tool has its model in `model.js`
- `assets/atlas.js` — labelled-diagram quizzes; `assets/photos.js` — photo/sound quizzes; `assets/pairs.js` — A→B fact quizzes
- `assets/geo/` — world map, globe and country codes; `assets/cards.*` — playing cards
- `dl/` — generated single-file downloads; one folder per tool

## Changing a tool

1. Edit the tool's folder (or `tools.json` to add one: a folder with `index.html` that loads `../assets/kit.css` and `../assets/kit.js` and sets `<body data-title="…">`).
2. Run `node build.mjs` — it stamps `?v=` versions on scripts, rebuilds `dl/*.html` and `tools.js`, and must print `ok`.
3. Commit and push to `main`; GitHub Pages publishes it.
