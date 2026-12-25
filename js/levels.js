// The Spanish course: the home page with the skill map, each unit, finding your level, and the level tests.
import { h, render, icon, menu } from './ui.js';
import { $, S, app, store, go, chrome, head, hear, pct, plural, worked, tag, marked, RING } from './common.js';
import { LEVELS, ABOUT, SKILLS, ACTS, PASS, unit, unitsAt, start, isOpen, placeStep, placeResult, scoreAct, best, tally, nextAct, skillMap, behind, testFor, partsLeft, scoreTest, rank } from './ladder.js';
import { PLACE } from './es-tests.js';
import { begin } from './run.js';
import { openTask } from './studio.js';
import { textType } from './marking.js';
import { due, mistakes, daysInRow, earn, wordTasks, progress, shuffle } from './coach.js';
import { canSpeak, canListen, sayAll, hush } from './speech.js';
import { todayKey } from './dates.js';

const up = (l) => l.toUpperCase();
const nextLevel = (l) => LEVELS[LEVELS.indexOf(l) + 1];
const act = (a) => ACTS[a].toLowerCase();

/* ---------- Home ---------- */
/** Today's answers, what's waiting to be reviewed, and points. Shared with the other languages. */
export function todayBlock(noun = 'phrase', main = true) {
  const s = S(); const n = due(s).length; const slips = mistakes(s); const today = s.days[todayKey()] || 0; const goal = s.settings.goal; const row = daysInRow(s); const lv = rank(s); const now = s.xpDays[todayKey()];
  return h`<div class="today"><div class="dots" role="img" aria-label="${today} of ${goal} answers today">${Array.from({ length: 5 }, (_, i) => h`<i class="${today >= ((i + 1) * goal) / 5 ? 'on' : ''}"></i>`)}</div><p>${today >= goal ? 'Goal met today' : `${goal - today} answers to go today`}${row > 1 ? `, ${row} days in a row` : ''}</p>${n || slips.length ? h`<div class="row">${n ? h`<a class="btn ${main ? 'primary' : ''}" href="#/review">Review ${plural(n, noun)}</a>` : ''}${slips.length ? h`<a class="btn" href="#/mistakes">Fix ${plural(slips.length, 'mistake')}</a>` : ''}</div>` : ''}</div>
    ${s.xp ? h`<div class="xp"><b>Level ${lv.n}</b><div class="xpbar" role="img" aria-label="${lv.held ? `Full until you pass the ${up(lv.test)} test` : `${lv.into} of ${lv.size} points to level ${lv.n + 1}`}"><i style="width:${(lv.into / lv.size) * 100}%"></i></div><span>${s.xp.toLocaleString()} XP${now ? `, ${now} today` : ''}</span>${lv.held ? h`<p class="held">You have the points for level ${lv.real}. Pass the ${up(lv.test)} test to move up.</p>` : ''}</div>` : ''}`;
}
function map() {
  const rows = skillMap(S()); const low = behind(S()); const how = { tested: 'passed in a test', placed: 'known from your placement', practised: '', none: 'not started' };
  return h`<section class="map" id="map"><h2 class="sec">Your four skills</h2><p class="lead">${low ? h`${SKILLS[low.skill]} is behind the others.${low.unit ? h` <a href="#/do/${low.unit.id}/${low.skill}">Practise it in “${low.unit.title}”</a>.` : ''}` : rows.some((r) => r.reach) ? 'They\'re moving up together.' : 'Each one fills in as you practise.'}</p>
    <div class="grid" role="table" aria-label="Your four skills by level"><div role="row" class="cols"><span role="columnheader"><span class="vh">Skill</span></span>${LEVELS.map((l) => h`<span role="columnheader">${up(l)}</span>`)}</div>${rows.map((r) => h`<div role="row" class="${low?.skill === r.skill ? 'low' : ''}"><b role="rowheader">${SKILLS[r.skill]}</b>${r.cells.map((c) => h`<span role="cell" class="cell ${c.how}"><i style="width:${c.fill * 100}%"></i><span class="vh">${up(c.level)} ${c.how === 'practised' ? pct(c.fill) : how[c.how]}</span>${c.how === 'tested' ? icon('check') : ''}</span>`)}</div>`)}</div>
    ${rows.some((r) => r.cells.some((c) => c.how === 'placed')) ? h`<p class="key"><i class="cell placed"></i> Known from your placement</p>` : ''}</section>`;
}
const chips = (u) => h`<div class="acts six">${Object.keys(ACTS).map((a) => { const x = best(S(), u.id, a); const next = nextAct(S(), u.level); return h`<a href="#/do/${u.id}/${a}" class="${next?.unit === u && next.act === a ? 'next' : ''}">${x >= PASS ? icon('check') : ''}${ACTS[a]}${x >= PASS ? h`<span class="vh">, done</span>` : ''}</a>`; })}</div>`;
export function courseHome() {
  const s = S(); const c = s.cefr; if (!c.level) { welcome(); return; } const view = LEVELS.includes(c.view) ? c.view : c.level; const open = isOpen(s, view); const next = nextAct(s, view); const t = tally(s, view); const passed = !!c.tests[view]?.passed; const go1 = next || null;
  chrome(h`<h1><span class="big">${up(view)}</span> ${ABOUT[view][0]}</h1><p class="lead">${ABOUT[view][1]}</p>
    <nav class="rungs" aria-label="Levels">${LEVELS.map((l) => h`<button type="button" data-lv="view:${l}" aria-pressed="${l === view}">${up(l)}${c.tests[l]?.passed ? icon('check') : isOpen(s, l) ? '' : icon('lock')}${isOpen(s, l) ? '' : h`<span class="vh">, locked</span>`}</button>`)}</nav>
    ${open ? h`<div class="row wrap go">${go1 && !(t.ready && !passed) ? h`<a class="btn primary" href="#/do/${go1.unit.id}/${go1.act}">${t.done ? 'Continue' : 'Start'}: ${act(go1.act)} in “${go1.unit.title}”</a>` : passed ? '' : h`<a class="btn primary" href="#/test/${view}">Take the ${up(view)} test</a>`}</div>` : h`<p class="tip"><b>${up(view)} is still locked.</b> It opens when you pass the ${up(LEVELS[LEVELS.indexOf(view) - 1])} test. You can look around, and if you think you're further on, <a href="#/place">find your level</a>.</p>`}
    ${todayBlock('card', false)}${map()}
    <h2 class="sec">${up(view)} units</h2><div class="thread">${unitsAt(view).map((u, i) => h`<section class="bub unit ${i % 2 ? 'me' : ''}"><h3>${open ? h`<a href="#/unit/${u.id}">${u.title}</a>` : u.title}</h3><p>${u.about}</p>${open ? chips(u) : h`<ul class="cans">${u.can.map((x) => h`<li>${x.text}</li>`)}</ul>`}</section>`)}
      <section class="bub unit test ${unitsAt(view).length % 2 ? 'me' : ''}"><h3>The ${up(view)} test</h3><p>${passed ? 'Passed. You can take it again whenever you like.' : `All four skills, one at a time.${nextLevel(view) ? ` Passing opens ${up(nextLevel(view))}.` : ''}`}</p>${open ? h`<div class="acts"><a href="#/test/${view}" class="${t.ready && !passed ? 'next' : ''}">${passed ? 'Take it again' : t.ready ? 'You\'re ready' : 'Take it early'}</a></div>${passed || t.ready ? '' : h`<p class="small">${t.left === 1 ? 'One more activity' : `${t.left} more activities`} and you'll be ready.</p>`}` : ''}</section></div>
    <p class="after"><a href="#/place">Find your level again</a></p>`, '');
}
function welcome() {
  chrome(h`<h1 lang="es">¡Hola!</h1><p class="lead">Spanish from A1 to C2, with listening, speaking, reading and writing in every unit. First, find out where to start.</p>
    <div class="bub unit wide"><h2>Find my level</h2><p>Short questions that get harder until they find your level. A beginner is done in a minute or two, and all 24 take about ten.</p><div class="acts"><a class="next" href="#/place">Start the placement test</a></div></div>
    <div class="bub unit me wide"><h2>Or choose it yourself</h2><p>New to Spanish? Begin at A1. If you already know your level, go straight there.</p><div class="acts"><button type="button" data-lv="begin:a1">Start at A1</button><button type="button" data-lv="choose" aria-haspopup="menu">Choose a level</button></div></div>
    ${S().xp ? todayBlock('card') : ''}`, '');
}

/* ---------- One unit ---------- */
const about = (u, a) => ({ words: `${u.words.length} words, met, heard and written`, grammar: u.grammar.title, listen: `“${u.listen.title}”, then questions and dictation`, speak: 'Three lines to say, then an answer of your own', read: `“${u.read.title}”, with questions`, write: `${textType(u.write.type).name[0].toUpperCase()}${textType(u.write.type).name.slice(1)}, ${u.write.min} to ${u.write.max} words` })[a];
export function unitPage(id) {
  const u = unit(id); if (!u) { go(''); return; } const s = S(); if (!isOpen(s, u.level)) { store.update((x) => { x.cefr.view = u.level; }); go(''); return; } const n = nextAct(s, u.level); const list = unitsAt(u.level); const after = list[list.indexOf(u) + 1];
  chrome(h`<p class="crumb"><a href="#/">${up(u.level)}</a></p><h1>${u.title}</h1><p class="lead">${u.about}</p>
    <h2 class="sec">By the end you can</h2><ul class="goals">${u.can.map((c) => { const ok = best(s, u.id, c.skill) >= PASS; return h`<li class="${ok ? 'ok' : ''}">${ok ? icon('check') : RING}<div>${c.text}<span>${SKILLS[c.skill]}</span></div></li>`; })}</ul>
    <h2 class="sec">Activities</h2><div class="cards">${Object.keys(ACTS).map((a) => { const x = s.cefr.best[u.id]?.[a]; return h`<a href="#/do/${u.id}/${a}" class="${n?.unit === u && n.act === a ? 'next' : ''}"><b>${ACTS[a]}</b><span>${about(u, a)}</span>${x === undefined ? '' : h`<em>${x >= PASS ? icon('check') : ''}${pct(x)}</em>`}</a>`; })}</div>
    <h2 class="sec">The words in this unit</h2><div class="book">${u.words.map((w) => { const k = progress(s).phrases[w.id]?.level || 0; return h`<div><span class="grow"><b lang="es">${w.es}</b><span>${w.en}</span></span><span class="lvl" role="img" aria-label="Level ${k} of 5">${[1, 2, 3, 4, 5].map((i) => h`<i class="${i <= k ? 'on' : ''}"></i>`)}</span>${hear(w.es, 'plain')}</div>`; })}</div>
    ${after ? h`<p class="after"><a href="#/unit/${after.id}">Next unit: ${after.title}</a></p>` : h`<p class="after"><a href="#/test/${u.level}">The ${up(u.level)} test</a></p>`}`, '');
}
/** Where to go after an activity: on through this unit, then whatever is left in the level. */
function onward(u, a) {
  const all = Object.keys(ACTS); const i = all.indexOf(a); const here = [...all.slice(i + 1), ...all.slice(0, i)].find((x) => best(S(), u.id, x) < PASS); if (here) return [`do/${u.id}/${here}`, `Next: ${act(here)}`];
  const n = nextAct(S(), u.level); if (n && n.unit !== u) return [`do/${n.unit.id}/${n.act}`, `Next: ${n.unit.title}`]; if (n) return [`unit/${u.id}`, 'Back to the unit']; return S().cefr.tests[u.level]?.passed ? [`unit/${u.id}`, 'Back to the unit'] : [`test/${u.level}`, `The ${up(u.level)} test`];
}
const opts = () => { const seen = progress(S()).phrases; return { voice: canSpeak(tag()), speak: S().settings.speak && canListen(), fresh: (id) => !seen[id] }; };
const settle = (u, a) => (score, weight = 5) => { let r; store.update((s) => { r = scoreAct(s, u.id, a, score); if (r.pts) { earn(s, r.pts); worked(s, weight); } }); return { pts: r.pts, note: r.was !== null && r.best > r.was ? 'A new best.' : '', next: onward(u, a) }; };
export const explain = (g) => h`${g.body.map((b) => (b.p ? h`<p>${b.p}</p>` : h`<div class="eg">${hear(b.es, 'tiny')}<div><b lang="es">${b.es}</b><span>${b.en}</span></div></div>`))}`;
export function activity(id, a) {
  const u = unit(id); if (!u || !ACTS[a]) { go(''); return; } if (!isOpen(S(), u.level)) { unitPage(id); return; } const back = [`unit/${id}`, 'Back to the unit'];
  const done = ({ score }) => { const r = settle(u, a)(score, 0); return { next: r.next, home: back }; };
  if (a === 'words') { const ids = u.words.map((w) => w.id); begin(`cefr:${id}`, ids, wordTasks(ids, opts()), done); return; }
  if (a === 'grammar') { lesson(u.grammar, `${up(u.level)} grammar`, back, () => begin(`cefr:${id}`, [], shuffle(u.grammar.items).map((i) => ({ kind: 'pick', id: i.id })), done)); return; }
  openTask({ skill: a, unit: u, label: `${up(u.level)} ${act(a)}`, level: up(u.level), back, onScore: settle(u, a), draft: a === 'write' ? { text: S().cefr.drafts[id], save: (t) => store.update((s) => { s.cefr.drafts[id] = t; }) } : null });
}
let ready = null;
/** A page that explains a grammar point, with the questions behind a button. */
export function lesson(g, label, back, start) { ready = { back, start }; render(app, h`<div class="lesson studio">${head(null, label)}<main class="page"><h1>${g.title}</h1><div class="bub text rule">${explain(g)}</div></main><footer class="verdict"><button class="btn primary" data-lv="ready">Try it: ${plural(g.items.length, 'question')}</button></footer></div>`); }

/* ---------- Finding your level ---------- */
const CAN = {
  speak: { a1: 'Say my name, my age and where I live', a2: 'Talk about my day, and order food', b1: 'Tell a story about something that happened to me', b2: 'Explain my opinion, and answer someone who disagrees', c1: 'Speak at length without hunting for words', c2: 'Say exactly what I mean, even about something delicate' },
  write: { a1: 'Write a few lines about myself', a2: 'Write a short message about my weekend', b1: 'Write an email with news, plans and reasons', b2: 'Write an article that weighs up two sides', c1: 'Write a formal letter that gets the tone right', c2: 'Write something people would enjoy reading' },
};
let test = null;
export const placing = () => test;
export const stopPlacing = () => { if (test) hush(); test = null; ready = null; };
export function place() { test = { answers: {}, can: {}, ask: null }; intro(); }
function intro() {
  render(app, h`<div class="lesson studio">${head(null, 'Find your level')}<main class="page"><h1>Find your level</h1><div class="bub text"><p>Four questions at each level: two on grammar, one short text to read and one to hear. When a level gets too hard, the test stops.</p><p>Then you'll say what you can do when you speak and write, because a quiz can't hear that.</p><p>If you don't know an answer, say so. A lucky guess would put you too high.</p></div>${canSpeak(tag()) ? '' : h`<p class="tip">This device has no Spanish voice, so you'll read the listening questions instead.</p>`}</main><footer class="verdict"><button class="btn primary" data-lv="ask">Start</button></footer></div>`);
}
function ask() {
  const at = placeStep(test.answers); if (at.done) { test.level = at.level; test.top = at.top; can('speak'); return; } const p = PLACE.find((x) => x.id === at.level); const q = [p.grammar.items[0], p.read.qs[0], p.listen.qs[0], p.grammar.items[1]][at.n]; const kind = ['grammar', 'read', 'listen', 'grammar'][at.n]; const voice = canSpeak(tag());
  test.ask = { ...at, right: q.opts[0], opts: shuffle(q.opts), lines: p.listen.lines, kind }; const count = Object.values(test.answers).flat().length;
  const cue = kind === 'read' ? h`<article class="bub text" lang="es"><h2>${p.read.title}</h2>${p.read.text.map((t) => h`<p>${t}</p>`)}</article>` : kind === 'listen' && voice ? h`<div class="bub me player"><button type="button" class="hear big" data-lv="play" aria-label="Play">${icon('play')}</button><div class="grow"><b>Listen first</b><p>You can play it as often as you need.</p></div></div>` : kind === 'listen' ? h`<article class="bub text" lang="es">${p.listen.lines.map((l) => h`<p>${l.text}</p>`)}</article>` : '';
  render(app, h`<div class="lesson">${head(count / 24, 'Placement test')}<main class="task">${cue}<div class="bub say"><strong class="sent" ${kind === 'grammar' ? h`lang="es"` : ''}>${marked(q.q)}</strong></div><div class="opts">${test.ask.opts.map((o, i) => h`<button type="button" data-lv="answer" data-i="${i}" lang="es"><kbd>${i + 1}</kbd>${o}</button>`)}</div></main><footer class="verdict"><button class="btn quiet" data-lv="answer" data-i="-1">I don't know</button></footer></div>`); scrollTo(0, 0);
  if (kind === 'listen' && voice) setTimeout(() => { if (test?.ask?.kind === 'listen' && test.ask.lines === p.listen.lines) sayAll(p.listen.lines, { tag: tag() }); }, 350);
}
function can(k) {
  test.asking = k; const n = { speak: 'speaking', write: 'writing' }[k];
  render(app, h`<div class="lesson studio">${head(k === 'speak' ? 0.9 : 0.96, 'Placement test')}<main class="page"><h1>And your ${n}?</h1><p class="ask">Pick the hardest one you can already do in Spanish without much trouble.</p><div class="opts">${LEVELS.map((l) => h`<button type="button" data-lv="can:${l}">${CAN[k][l]}</button>`)}<button type="button" data-lv="can:">None of these yet</button></div></main></div>`); scrollTo(0, 0);
}
function result() {
  const r = placeResult(test.level, test.can); test.result = r; const kind = LEVELS.indexOf(r.level) < LEVELS.indexOf(test.level); const open = S().cefr.level;
  render(app, h`<div class="lesson studio end">${head(null, 'Your level')}<main class="page room"><h1>Start at ${up(r.level)}</h1><p class="lead">${ABOUT[r.level][0]}. ${test.top ? 'You got through every level of the test.' : `The questions got too hard at ${up(test.level)}.`}${kind ? ' Your speaking or writing is a step behind that, so starting a level lower will help it catch up.' : ''}</p>
    <div class="bub"><ul class="found">${Object.entries({ read: r.read, listen: r.listen, speak: r.speak, write: r.write }).map(([k, l]) => h`<li class="ok">${icon('flag')}<div><b>${SKILLS[k]}: work on ${up(l)}</b><p>${['read', 'listen'].includes(k) ? 'From the test.' : 'From what you said.'}</p></div></li>`)}</ul><p class="muted">It's a short test, so treat it as a good guess. You can change level later.</p></div></main><footer class="verdict"><button class="btn quiet" data-lv="choose" aria-haspopup="menu">Choose another level</button><button class="btn primary" data-lv="begin:${r.level}">${open ? `Go to ${up(r.level)}` : `Start ${up(r.level)}`}</button></footer></div>`); scrollTo(0, 0);
}
function beginAt(level) { const r = test?.result || null; store.update((s) => start(s, level, r, todayKey()), 'Level'); stopPlacing(); go(''); }

/* ---------- Level tests ---------- */
const PARTS = { listen: 'Hear a text and answer four questions.', speak: 'Say two lines, then answer a question.', read: 'Read a text and answer four questions.', write: 'Write one text to a task.' };
export function testPage(l) {
  const s = S(); if (!LEVELS.includes(l) || !isOpen(s, l)) { go(''); return; } const t = s.cefr.tests[l] || {}; const left = partsLeft(s, l); const n = nextLevel(l);
  chrome(h`<p class="crumb"><a href="#/">${up(l)}</a></p><h1>The ${up(l)} test</h1><p class="lead">${t.passed ? `Passed.${n ? ` ${up(n)} is open.` : ' There\'s no level above this one.'}` : left.length < 4 ? `${plural(left.length, 'part')} to go. You only repeat the ones you haven't passed, with new questions.` : `Four parts, in any order. You need ${pct(PASS)} in each${n ? `, and then ${up(n)} opens` : ''}.`}</p>
    <div class="cards">${Object.keys(SKILLS).map((k) => h`<a href="#/test/${l}/${k}" class="${left[0] === k && !t.passed ? 'next' : ''}"><b>${SKILLS[k]}</b><span>${PARTS[k]}</span>${t[k] === undefined ? '' : h`<em>${t[k] >= PASS ? icon('check') : ''}${pct(t[k])}</em>`}</a>`)}</div>
    <p class="tip">${canListen() ? 'The speaking part uses your browser\'s speech recognition.' : 'This browser has no speech recognition, so you\'ll rate the speaking part yourself.'} This is practice, and doesn't give you an official certificate.</p>`, '');
}
export function testPart(l, k) {
  if (!LEVELS.includes(l) || !SKILLS[k] || !isOpen(S(), l)) { go(''); return; } const back = [`test/${l}`, 'Back to the test'];
  openTask({ skill: k, unit: testFor(S(), l, k), test: true, label: `${up(l)} test, ${act(k)}`, level: up(l), back, onScore: (score) => {
    let r; let pts = 0; store.update((s) => { const was = s.cefr.tests[l]?.[k] ?? null; r = scoreTest(s, l, k, score, todayKey()); pts = r.pts + (was === null ? 10 : 0); earn(s, pts); worked(s, 5); });
    if (r.first) return { pts, again: false, note: r.opened ? `That's all four. You've passed ${up(l)}, and ${up(r.opened)} is open.` : `That's all four. You've passed ${up(l)}.`, next: ['', r.opened ? `Go to ${up(r.opened)}` : 'Back to the course'] };
    const next = r.left.find((x) => x !== k); return { pts, again: false, note: score >= PASS ? 'This part is passed.' : `You need ${pct(PASS)}. Next time the questions will be different.`, next: score >= PASS && next ? [`test/${l}/${next}`, SKILLS[next]] : back };
  } });
}

/* ---------- Events ---------- */
export function levelsClick(t) {
  const d = t.dataset; if (!d.lv) { if (test && 'quit' in d) { stopPlacing(); go(''); return true; } if (ready && 'quit' in d) { const b = ready.back[0]; ready = null; go(b); return true; } return false; } const [what, x] = d.lv.split(':');
  if (what === 'view') { store.update((s) => { s.cefr.view = x; }); const y = scrollY; courseHome(); scrollTo(0, y); $(`[data-lv="view:${x}"]`)?.focus({ preventScroll: true }); }
  if (what === 'begin') beginAt(x);
  if (what === 'choose') menu(t, LEVELS.map((l) => ({ label: `${up(l)}: ${ABOUT[l][0].toLowerCase()}`, run: () => beginAt(l) })));
  if (what === 'ready') { const f = ready.start; ready = null; f(); }
  if (what === 'ask') ask();
  if (what === 'play') sayAll(test.ask.lines, { tag: tag() });
  if (what === 'answer') { const a = test.ask; hush(); (test.answers[a.level] ||= []).push(a.opts[+d.i] === a.right); ask(); }
  if (what === 'can') { test.can[test.asking] = x || null; if (test.asking === 'speak') can('write'); else result(); }
  return true;
}
