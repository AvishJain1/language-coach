<div align="center">

<img src="icons/icon.svg" width="88" alt="Parley icon">

# Parley

**Spanish from first words to C2, one skill at a time. Plus everyday phrases in French, German and Italian.**

Free, works offline, installs to your home screen, and needs no account.

[**Open Parley →**](https://avishjain1.github.io/language-coach/)

<img src="docs/screenshots/course.png" width="760" alt="The A2 course, with the levels, today's goal and the map of four skills">

</div>

## Why

Most language apps teach you to tap the right answer. Then someone speaks to you, or hands you a blank page, and it falls apart. Parley follows the six levels schools and employers use, A1 to C2, and trains listening, speaking, reading and writing separately. A map shows which one is behind, so you know what to work on next.

## Features

**Six levels**
- 22 units from A1 to C2, each with things you'll be able to do, such as "follow simple directions" at A2, or "give an opinion, back it up and answer an objection" at B2
- A placement test to find your level, which takes a few minutes. Or pick a level yourself.
- A test at the end of each level, in all four skills. Pass every part to open the next level. If you miss one, only that part comes back, with new questions.
- A skill map from A1 to C2 for each of the four skills, and a nudge towards the one that's behind
- Words you've met and grammar you got wrong come back for review, after 1, 3, 7, 16 and then 40 days
- Points and game levels are tied to the course: harder work earns more, and you can't pass certain levels until you've passed the matching test

**Four skills**
- **Listening:** short talks and conversations at normal or slow speed, then questions, then dictation
- **Speaking:** say a sentence and see which words came across, which were missing and what was heard instead. Small differences in accent are fine. Then answer a question in your own words.
- **Reading:** original texts for every level, with a reason for each answer
- **Writing:** short tasks, checked for length, tenses, useful words and layout, with a model answer to compare

**Tenses**
- Drills for all 13 tenses: spot it, choose it, conjugate it, or move a sentence into another tense
- Every answer says why. A guide explains each tense, with tables and the classic mix-ups, like preterite or imperfect.
- The tenses you miss come up more often

**IB MYP Spanish**
- A track for Phases 1 to 6, with the grammar each phase usually covers
- Four practice tasks per phase: listening, reading, speaking about a picture, and writing an email, blog post, article or other text type
- Mark yourself out of 8 against a rubric in plain words, and rewrite the rubric if your teacher's is different

**Everyday**
- Phrases for a café, a station, a restaurant and more, in Spanish, French, German and Italian, each ending in a conversation you carry yourself
- Your own packs: paste in a list of words and get lessons and reviews for them
- A phrasebook you can search

New here? A guided tour starts once you've picked a language, and lives in Settings after that.

## Screenshots

<img src="docs/screenshots/speak-diff.png" width="49%" alt="A spoken sentence, with the word that didn't come across marked">
<img src="docs/screenshots/writing.png" width="49%" alt="A writing task with what the checks found and a model answer">
<img src="docs/screenshots/tenses.png" width="49%" alt="The tenses page: how well you know each one, and the drills">
<img src="docs/screenshots/t-spot.png" width="49%" alt="Spotting the tense in a sentence">
<img src="docs/screenshots/guide.png" width="49%" alt="The guide to a tense, with tables">
<img src="docs/screenshots/l-build.png" width="49%" alt="Building a sentence from tiles">
<img src="docs/screenshots/myp.png" width="49%" alt="The MYP track: six phases, each with four tasks">
<img src="docs/screenshots/myp-picture.png" width="49%" alt="A picture to talk about in an MYP speaking task">
<img src="docs/screenshots/talk.png" width="49%" alt="An everyday conversation">
<img src="docs/screenshots/dark.png" width="49%" alt="Dark theme, learning Italian">
<img src="docs/screenshots/phone-course.png" width="24%" alt="The course on a phone">
<img src="docs/screenshots/phone-listen.png" width="24%" alt="A listening task on a phone, with normal and slower speed">
<img src="docs/screenshots/phone-speak.png" width="24%" alt="Speaking on a phone">
<img src="docs/screenshots/phone-talk.png" width="24%" alt="A French conversation on a phone">

## What needs a voice, a microphone or a connection

Almost everything works offline. These parts depend on your device:

| Part | What it uses | Without it |
| --- | --- | --- |
| Reading aloud | A Spanish voice installed on your device | You can read the text instead of hearing it, and Parley says so |
| Checking what you say | Speech recognition, in Chrome, Edge and some others. Chrome needs the internet for it, and sends the sound to Google. | Record yourself, play it back and rate it |
| Recording | A microphone, and your permission | Say it out loud and rate yourself |

Pick Spain or Mexico in **Settings**. It changes the voice, the recognition and whether you practise the *vosotros* forms.

## Claude for feedback (optional)

Parley marks your work on your device with written rules. If you add your own Anthropic API key in **Settings**, you can also ask Claude to comment on a piece of writing or a spoken answer. Then:

- the task and your answer are sent to Anthropic, who keep them for up to 30 days, and each request costs you a little
- the key is stored only in this browser, and never goes into backups
- nothing is sent until you press **Ask Claude about it**

It uses Claude Opus 5.6 unless you pick a cheaper model. If its safety filter declines a request, Anthropic's API may hand that request to another Claude model.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1` to `4` | Pick an answer |
| `Enter` | Check, or go on |
| `Backspace` | Take back the last word tile |

## How it's built

Plain HTML, CSS and JavaScript modules, with no framework, build step or dependencies.

```
js/es-a.js, es-b.js, es-c.js   the Spanish course, A1 to C2, as plain text
js/es-tests.js                 placement and level tests
js/es-myp.js                   the MYP phases, tasks and rubric
js/format.js                   turns that text into units, and says which line is wrong
js/ladder.js                   levels, unlocking, the skill map, points (tested)
js/marking.js                  marks speech, dictation and writing (tested)
js/verbs.js                    conjugates verbs (tested)
js/spotting.js                 finds the tenses in a text (tested)
js/drills.js                   tense drills and the reason for each answer (tested)
js/coach.js                    lessons and review dates (tested)
js/course.js, packs.js         everyday phrases, and your own packs
js/scenes.js                   pictures to talk about, drawn in SVG
js/speech.js                   voices, recognition and recording
js/tutor.js, claude.js         the optional Claude connection
js/levels.js, studio.js,
   tenses.js, myp.js, app.js   the screens
sw.js                          offline cache
```

- **The course is text.** Each unit is a readable block, so adding one means writing it, not coding it. A test checks that every unit is complete and that every model answer passes its own task.
- **Speech is compared word by word.** Sounds that Spanish doesn't tell apart, like *b* and *v*, count as the same, and so do *z* and *s* because much of the Spanish-speaking world says them alike.
- **Tenses are found from verb forms**, about 640 verbs of them, with rules for words that only look like verbs: "la cocina" isn't one, "mi padre cocina" is.

## Limits

- The texts, questions and model answers were written for this app. No native speaker or teacher has reviewed them, so if something sounds off, please open an issue.
- The writing checks follow rules. They see length, tenses, words and layout, not whether a sentence makes sense.
- Speech recognition tidies up what it hears, so a match means you were understood, not that your accent is perfect.
- The levels follow the ideas behind the Council of Europe's descriptors, and the MYP track follows the published criteria and phases in broad terms. Parley isn't connected with either organisation, and passing a level here isn't a certificate.
- Progress lives in this browser. Use **Settings → Back up** to keep a copy or move to another device.

## Run it locally

```bash
git clone https://github.com/AvishJain1/language-coach.git
cd language-coach
npm start   # serves http://localhost:8080 (needs Python 3)
npm test    # runs the logic tests (Node 20+)
```

There is nothing to install or build. If you change a file, bump `VERSION` in `sw.js` so installed copies update.

Fonts are bundled under the SIL Open Font License; the licence texts are in `fonts/`.
