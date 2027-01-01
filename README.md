# N5 Tanglish

![JLPT N5](https://img.shields.io/badge/JLPT-N5-B23317)
![No build](https://img.shields.io/badge/build-none-green)
![Vanilla JS](https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20JS-vanilla-blue)

**Live site:** [https://jeogoldberg21.github.io/nihongo-tanglish/](https://jeogoldberg21.github.io/nihongo-tanglish/)

![N5 Tanglish home page](assets/screenshot.png)

Learn **JLPT N5 Japanese through Tamil, Hindi, Malayalam, or Nepali** — with an English UI, and every explanation in the learner language written in Latin letters (Tanglish, Hinglish, Manglish, Nepglish). You can switch languages anytime in **Settings** while keeping the same progress.

Japanese shares a verb-final sentence pattern with these languages, so this app teaches Japanese *by comparison*: particles are explained as familiar suffixes/postpositions (`-ku`, `-ah`, `-oda` in Tamil; `-ko`, `-mein`, `-ki` in Hindi, etc.), unfamiliar sounds get special callouts, and every grammar lesson has a “Watch out” box for common learner mistakes.

## Features

- **Particles** — all 16 N5 particles explained through your chosen language's suffixes/postpositions, plus:
  - `wa` vs `ga` and `ni` / `e` / `de` confusion guides
  - an interactive sentence builder showing Japanese and learner-language word order side by side
  - a cheat-sheet table and a dedicated particle quiz
- **Kana** — all 46 hiragana + 46 katakana with pronunciation notes, dakuten/combo sounds, and audio
- **Words & flashcards** — 186 core N5 words in 11 themes; flip cards, listen, shuffle, mark known
- **Kanji** — 74 core kanji with learner-language meanings under every tile, search by meaning/reading/word, and a Jisho/WaniKani-style entry: JLPT badge, topic, stroke count, reading pills (kun/on-yomi when online data loads), example word with localized gloss, and a link to the stroke-order animation on Jisho
- **Grammar** — 11 lessons explained in your chosen language with examples and common mistake warnings
- **Phrases** — 5 real-life dialogues (self-introduction, restaurant, train, shopping, everyday talk) with audio
- **Practice** — 10-question quizzes (Kana, Particles, Words, Kanji, Mixed) with a note after every answer, a **Sentence Builder** tile game (Easy/Medium/Hard), and offline **Writing** practice (trace hiragana, katakana, and kanji on canvas)
- **Study notes** — complete N5 notes generated from the lessons in your chosen language; download as a single offline HTML file or print / save as PDF
- **Settings** — switch between Tamil (Tanglish), Hindi (Hinglish), Malayalam (Manglish), and Nepali (Nepglish) without losing progress
- **Progress** — XP, day streak, words known and lesson completion, saved locally in your browser (no account)

## Run it

No build step and no dependencies — it's plain HTML/CSS/JS.

Option 1: open `index.html` in Chrome or Edge.

Option 2: serve it locally:

```bash
python -m http.server 8765
# then visit http://localhost:8765
```

Sound note: pronunciation uses your device's Japanese voice if installed, otherwise an online Japanese voice as fallback (needs internet). Embedded preview panels sometimes block external audio — a regular browser tab works best.

## Project structure

```
index.html         page shell + section layout
css/styles.css     all styling
js/data.js         base Tamil (Tanglish) learning content (kana, particles, words, kanji, grammar, phrases)
js/hindi.js        Hindi (Hinglish) language layer
js/malayalam.js    Malayalam (Manglish) language layer
js/nepali.js       Nepali (Nepglish) language layer
js/app.js          app logic: navigation, i18n, flashcards, quizzes, sentence builder, writing practice, notes, audio, progress
assets/            screenshot used in this README
```

## Customizing content

Everything is data-driven. To add words, edit `vocabRaw` in `js/data.js` — each entry is `[theme, japanese, romaji, english, tamil, ...]`. Kanji live in `kanjiRaw` (`[kanji, english, tamil, reading, example, example romaji, example english]`), and particles/grammar are plain objects with explanation fields. Keep `js/hindi.js`, `js/malayalam.js`, and `js/nepali.js` aligned by index/id when adding or reordering entries. No UI changes needed.

## Tech

- Vanilla HTML, CSS and JavaScript — no framework, no build, no `npm install`
- Progress in `localStorage`
- Speech: Web Speech API with an online TTS fallback
- Optional kanji metadata (stroke count, kun/on readings) from [kanjiapi.dev](https://kanjiapi.dev) when online; the app works fully offline without it

## Roadmap ideas

- [ ] Expand vocabulary toward the full ~800-word N5 list
- [ ] JLPT N4 content
- [ ] Offline stroke-order images
- [ ] Dark mode
- [ ] PWA for offline use / installability

## License

No license specified yet. Add a `LICENSE` file if you want others to reuse the code.
