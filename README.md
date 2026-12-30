# N5 Tanglish

![JLPT N5](https://img.shields.io/badge/JLPT-N5-B23317)
![No build](https://img.shields.io/badge/build-none-green)
![Vanilla JS](https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20JS-vanilla-blue)

**Live site:** [https://jeogoldberg21.github.io/nihongo-tanglish/](https://jeogoldberg21.github.io/nihongo-tanglish/)

![N5 Tanglish home page](assets/screenshot.png)

Learn **JLPT N5 Japanese through Tamil** — with an English UI, but every explanation in spoken Tamil written in English letters (Tanglish), the way Tamil speakers actually talk.

Tamil and Japanese share the same word order (subject → object → verb), so this app teaches Japanese *by comparison with Tamil*: particles are explained as Tamil suffixes (`-ku`, `-ah`, `-oda`), sounds that don't exist in Tamil get special callouts, and every grammar lesson has a “Watch out” box for mistakes Tamil learners commonly make.

## Features

- **Particles (Tamil vs Japanese)** — all 16 N5 particles explained through Tamil suffixes, plus:
  - `wa` vs `ga` and `ni` / `e` / `de` confusion guides
  - an interactive sentence builder showing Japanese and Tamil word order side by side
  - a cheat-sheet table and a dedicated particle quiz
- **Kana** — all 46 hiragana + 46 katakana with Tanglish pronunciation notes, dakuten/combo sounds, and audio
- **Words & flashcards** — 186 core N5 words in 11 themes; flip cards, listen, shuffle, mark known
- **Kanji** — 74 core kanji with the Tamil meaning under every tile, search by meaning/reading/word, and a Jisho/WaniKani-style entry: JLPT badge, topic, stroke count, reading pills (kun/on-yomi when online data loads), example word with Tamil gloss, and a link to the stroke-order animation on Jisho
- **Grammar** — 11 lessons explained in Tanglish with examples and Tamil-learner mistake warnings
- **Phrases** — 5 real-life dialogues (self-introduction, restaurant, train, shopping, everyday talk) with audio
- **Practice** — 10-question quizzes (Kana, Particles, Words, Kanji, Mixed) with a Tamil note after every answer, plus a **Sentence Builder** tile game (Easy/Medium/Hard) where you tap Japanese tiles into order to match a Tamil sentence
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
index.html      page shell + section layout
css/styles.css  all styling
js/data.js      ALL learning content (kana, particles, words, kanji, grammar, phrases)
js/app.js       app logic: navigation, flashcards, quizzes, audio, progress
assets/         screenshot used in this README
```

## Customizing content

Everything is data-driven. To add words, edit `vocabRaw` in `js/data.js` — each entry is `[theme, japanese, romaji, english, tamil, ...]`. Kanji live in `kanjiRaw` (`[kanji, english, tamil, reading, example, example romaji, example english]`), particles and grammar are plain objects with Tanglish/Tamil explanation fields. No UI changes needed.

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

## Deployment

Live site: https://jeogoldberg21.github.io/nihongo-tanglish/

Hosted on GitHub Pages from the `main` branch (root folder). Every push to `main` redeploys automatically in about a minute. There is no build step — Pages serves the static files as-is.

## License

No license specified yet. Add a `LICENSE` file if you want others to reuse the code.
