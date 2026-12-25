<div align="center">

<img src="icons/icon.svg" width="88" alt="Parley icon">

# Parley

**Learn the phrases you'll use, then hold a conversation. Spanish, French, German and Italian.**

Free, works offline, installs to your home screen, and needs no account.

[**Open Parley →**](https://avishjain1.github.io/language-coach/)

<img src="docs/screenshots/home.png" width="760" alt="Home: situations as a thread of speech bubbles">

</div>

## Why

Most language apps teach you to say that the elephant drinks milk. Parley teaches eighty phrases you'd need on a trip, in eight situations, and ends each one with a conversation you have to carry yourself.

## Features

- **Eight situations.** Hellos, the café, directions, trains, restaurants, shopping, plans, and when things go wrong. Each has two five-phrase lessons and a role-play.
- **Lessons that build up.** You meet a phrase, recognise it, put it together from tiles, then write it from memory. Anything you miss comes round again before the lesson ends.
- **Fair marking.** Capitals and punctuation never matter. A missing accent or a small slip still counts, and Parley shows you the right spelling.
- **Conversations.** The other person talks, you pick your line, and a wrong reply tells you what you just said.
- **Spaced reviews.** Phrases come back after 1, 3, 7, 16 and 40 days, sooner if you slip.
- **Points and mistakes.** Harder questions earn more XP, and points add up to levels. Phrases you got wrong wait on the home page until you've got each one right twice.
- **Your own packs.** Paste in a list of phrases and get the same lessons, reviews and phrasebook. Save a pack as a file to share it. A pack of 30 Spanish starter words is one tap away.
- **Listening and speaking.** Phrases are read aloud with your device's own voices, at full or slow speed. Speaking exercises are optional.
- **Phrasebook.** Everything in one searchable list, with how well you know each phrase.
- **Yours.** No account, no adverts, no lost hearts. Works offline, with backup and restore.

## Screenshots

<img src="docs/screenshots/talk.png" width="49%" alt="A role-play conversation in Spanish">
<img src="docs/screenshots/l-Putittogether.png" width="49%" alt="Building a phrase from tiles">
<img src="docs/screenshots/pack.png" width="49%" alt="A pack of your own">
<img src="docs/screenshots/phrases.png" width="49%" alt="The phrasebook">
<img src="docs/screenshots/dark.png" width="49%" alt="Dark theme, learning Italian">
<img src="docs/screenshots/phone-home.png" width="30%" alt="French on a phone">
<img src="docs/screenshots/phone-talk.png" width="30%" alt="A conversation on a phone">

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1` to `4` | Pick an answer |
| `Enter` | Check, or go on |
| `Backspace` | Take back the last word tile |

## How it's built

- `js/course.js` holds the course: one line per phrase with all the languages side by side, so a new language is one more column.
- `js/coach.js` does the marking, lesson building and review scheduling, with no DOM. The tests check that every phrase exists in every language, that no two share the same text, and that tiles can always build the answer.
- `js/packs.js` reads your own packs from pasted text or files.
- `js/speech.js` wraps the browser's speech synthesis and recognition.

## Limits

- The course was written for this app and hasn't been reviewed by native speakers. If you spot something off, please open an issue.
- Reading aloud needs a voice for the language on your device. Without one, listening exercises become reading exercises.
- Speaking exercises use the browser's speech recognition. Some browsers send the audio to their maker, and some don't have it, so it's off until you turn it on.

## Run it locally

```bash
git clone https://github.com/AvishJain1/language-coach.git
cd language-coach
npm start   # serves http://localhost:8080 (needs Python 3)
npm test    # runs the logic tests (Node 20+)
```

There is nothing to install or build. If you change a file, bump `VERSION` in `sw.js` so installed copies update.

Fonts are bundled under the SIL Open Font License; the licence texts are in `fonts/`.
