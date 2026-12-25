// Lessons made of quick questions: phrases, words, grammar and tense drills. One question at a time, and the ones you miss come back before the end.
import { h, render, icon, confirmSheet } from './ui.js';
import { $, $$, S, L, app, tag, store, say, hear, head, marked, accents, worked } from './common.js';
import { COURSE, phrase } from './course.js';
import { TENSES } from './verbs.js';
import { drillCard, markForm, tally } from './drills.js';
import { progress, plain, mark, markWord, cloze, heard, record, options, tiles, shuffle, worth, earn } from './coach.js';
import { listen } from './speech.js';
import { lessonsIn } from './packs.js';
import { todayKey } from './dates.js';

let run = null;
export const running = () => run;
export const stopRun = () => { run = null; };
const REVISIT = ['review', 'mistakes'];
/** after(result) can score the lesson and say where to go next: { links: [[path, label]], note, home }. */
export function begin(key, ids, tasks, after = null) { run = { key, ids, tasks, after, at: 0, xp: 0, missed: new Set(), first: new Map(), state: 'ask' }; step(); }

const lang = () => S().lang;
const optList = (col) => h`<div class="opts">${run.opts.map((o, i) => h`<button type="button" data-opt="${o.id}" lang="${o.lang || col}"><kbd>${i + 1}</kbd>${o[col]}</button>`)}</div>`;
const typeBox = (label, l = lang()) => h`<form class="typebox" id="tf"><input name="t" lang="${l}" aria-label="${label}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type here">${accents()}</form>`;
const ASK = { grammar: 'Which one fits?', spot: 'Which tense is the marked verb in?', ctx: 'Which form fits?' };
const TASKS = {
  meet: (p, t) => h`<p class="ask">${p.level ? 'New word' : 'New phrase'}</p><div class="bub say">${hear(t)}<div><strong lang="${lang()}">${t}</strong><small>${p.en}</small></div></div>${p.ex ? h`<div class="bub me ex">${hear(p.ex, 'plain')}<span lang="es">${p.ex}</span></div>` : ''}`,
  choose: (p) => h`<p class="ask">How do you say this?</p><div class="bub say"><strong>${p.en}</strong></div>${optList(lang())}`,
  read: (p, t) => h`<p class="ask">What does this mean?</p><div class="bub say">${hear(t)}<strong lang="${lang()}">${t}</strong></div>${optList('en')}`,
  listen: (p, t) => h`<p class="ask">What did you hear?</p><div class="row" style="gap:16px">${hear(t, 'big')}<button type="button" class="btn small" data-slow="${t}">Slower</button></div>${optList('en')}`,
  build: (p) => h`<p class="ask">Put it together</p><div class="bub say"><strong>${p.en}</strong></div><div class="slot" aria-label="Your answer" aria-live="polite"></div><div class="tiles">${run.tiles.map((w, i) => h`<button type="button" class="tile" data-tile="${i}" lang="${lang()}">${w}</button>`)}</div>`,
  type: (p) => h`<p class="ask">Write it in ${L().name}${/^(el|la|los|las) /.test(p[lang()]) && p.level ? ', with el or la' : ''}</p><div class="bub say"><div><strong>${p.en}</strong>${cloze(p) ? h`<small lang="es">${marked(cloze(p))}</small>` : ''}</div></div>${typeBox(`Your answer in ${L().name}`)}`,
  speak: (p, t) => h`<p class="ask">Say it out loud</p><div class="bub say">${hear(t)}<div><strong lang="${lang()}">${t}</strong><small>${p.en}</small></div></div><button type="button" class="hear big" data-mic aria-label="Start speaking" style="margin:0 auto">${icon('mic')}</button><p id="heard" class="ask" style="text-align:center;min-height:28px" aria-live="polite"></p>`,
  pick: (p) => h`<p class="ask">${ASK[p.mode]}</p><div class="bub say"><div><strong class="sent" lang="es">${marked(p.q)}</strong>${p.mode === 'ctx' ? h`<small lang="es">${p.inf}</small>` : ''}</div></div>${optList('text')}`,
  gap: (p) => (p.mode === 'conj'
    ? h`<p class="ask">Put it in the ${TENSES[p.tense][0].toLowerCase()} <span class="es">(<span lang="es">${TENSES[p.tense][1]}</span>)</span></p><div class="bub say"><div><strong lang="es">${p.verb}</strong><small>${p.en}</small></div></div><div class="bub me ex"><span>For <b lang="es">${p.person}</b></span></div>${typeBox('Your answer', 'es')}`
    : h`<p class="ask">Now in the ${TENSES[p.tense][0].toLowerCase()} <span class="es">(<span lang="es">${TENSES[p.tense][1]}</span>)</span></p><div class="bub say"><strong class="sent" lang="es">${marked(p.from)}</strong></div><div class="bub me say"><div><strong class="sent" lang="es">${marked(p.q)}</strong><small lang="es">${p.inf}</small></div></div>${typeBox('The missing verb', 'es')}`),
};

function step() {
  const t = run.tasks[run.at];
  if (!t) { finish(); return; }
  const p = t.within ? drillCard(t.id, t.within) : phrase(t.id); const text = p[lang()]; const l = lang();
  const opts = t.kind === 'pick' ? shuffle(p.opts.map((x, i) => ({ id: i ? `~${i}` : t.id, text: x, lang: p.mode === 'spot' ? 'en' : 'es' }))) : t.kind === 'choose' ? options(p, l) : ['read', 'listen'].includes(t.kind) ? options(p, 'en', Math.random, 4, l) : [];
  Object.assign(run, { state: 'ask', picked: [], opts, tiles: t.kind === 'build' ? tiles(p, l) : [] });
  render(app, h`<div class="lesson">${head(run.at / run.tasks.length)}<main class="task">${TASKS[t.kind](p, text)}</main><footer class="verdict" id="verdict">${foot(t)}</footer></div>`);
  if (t.kind === 'meet' || t.kind === 'listen') say(text);
  $('#tf input')?.focus();
}
const foot = (t) => (t.kind === 'meet' ? h`<button class="btn primary" data-next>Got it</button>` : ['build', 'type', 'gap'].includes(t.kind) ? h`<button class="btn quiet" data-skip>I don't know</button><button class="btn primary" data-check>Check</button>` : h`<button class="btn quiet" data-skip>${t.kind === 'speak' ? "Can't speak now" : "I don't know"}</button>`);

function judge(right, note = '') {
  if (run.state !== 'ask') return;
  run.state = 'told';
  const t = run.tasks[run.at]; const p = phrase(t.id); const card = !!p.kind; const text = card ? '' : p[lang()];
  if (!run.first.has(t.id)) run.first.set(t.id, right); else if (!right) run.first.set(t.id, false);
  const pts = right ? worth(t.kind, t.again) : 0; run.xp += pts;
  store.update((s) => {
    earn(s, pts); if (p.tense && !t.again) tally(s, p.tense, right);
    // Grammar and tenses only join your reviews once you've missed them. For words, only the last kind of question proves you know one, so that sets the level.
    const easy = card ? !progress(s).phrases[t.id] : !['type', 'speak'].includes(t.kind) && !REVISIT.includes(run.key);
    if (right && easy) worked(s); else record(s, t.id, right);
  });
  if (!right) { run.missed.add(t.id); if (run.tasks.filter((x) => x.id === t.id && x.again).length < 2) run.tasks.push({ ...t, again: true }); }
  $$('.opts button, .tile, .typebox input, [data-mic]').forEach((b) => { b.disabled = true; });
  $(`[data-opt="${t.id}"]`)?.classList.add('right');
  const v = $('#verdict'); const full = p.answer && p.mode === 'turn' ? p.q.replace('___', p.answer) : p.answer;
  v.className = `verdict ${right ? 'yes' : 'no'}`;
  const more = card ? h`${full ? h`<span class="ans" lang="es">${full}</span>` : ''}${note ? h`${note} ` : ''}${p.why}` : note || (right && !['listen', 'read'].includes(t.kind) ? '' : h`<span lang="${lang()}">${text}</span> <span class="muted">${p.en}</span>`);
  render(v, h`${card ? '' : hear(text, 'plain')}<div class="grow" role="status"><b>${right ? (note && !card ? 'Nearly perfect' : shuffle(['Right', 'Exactly', 'That’s it', 'Yes'])[0]) : 'Not quite'}${pts ? h` <span class="pts">+${pts}</span>` : ''}</b><div>${more}</div></div><button class="btn primary" data-next>Continue</button>`);
  $('[data-next]').focus();
  if (t.kind !== 'speak' && text) say(text);
}
function check() {
  const t = run.tasks[run.at]; const p = phrase(t.id); const answer = p[lang()];
  if (t.kind === 'build') { if (!run.picked.length) return; judge(plain(run.picked.map((i) => run.tiles[i]).join(' ')) === plain(answer)); return; }
  const typed = $('#tf input').value; if (!typed.trim()) return;
  if (t.kind === 'gap') { const m = markForm(typed, p); judge(m.right, m.note === 'accent' ? 'Watch the accents.' : m.note); return; }
  const m = markWord(typed, p, lang()); const show = h`<b lang="${lang()}" style="font-size:inherit">${answer}</b>`;
  judge(m !== 'wrong', { accents: h`Watch the accents: ${show}`, typo: h`Small slip: ${show}`, article: h`Learn it with its article: ${show}` }[m]);
}
function drawSlot() {
  render($('.slot'), run.picked.map((i, k) => h`<button type="button" class="tile" data-back="${k}" lang="${lang()}">${run.tiles[i]}</button>`));
  $$('.tiles .tile').forEach((b) => b.classList.toggle('used', run.picked.includes(+b.dataset.tile)));
}
async function mic(b) {
  const t = run; const at = run.at; const answer = phrase(run.tasks[at].id)[lang()];
  b.disabled = true; $('#heard').textContent = 'Listening…';
  try {
    const guesses = await listen(tag());
    if (run !== t || run.at !== at) return;
    const best = Math.max(...guesses.map((g) => heard(g, answer)));
    if (best >= 0.75) judge(true); else { $('#heard').textContent = `Heard “${guesses[0]}”. Try once more.`; b.disabled = false; t.tries = (t.tries || 0) + 1; if (t.tries > 2) { t.tries = 0; judge(false); } }
  } catch (e) { if (run === t && $('#heard')) { $('#heard').textContent = e.message === 'not-allowed' ? 'Microphone blocked in your browser’s settings.' : 'Didn’t catch that. Tap to try again.'; b.disabled = false; } }
}
function finish() {
  const r = run; const [n, part] = r.key.split('-'); const course = /^\d/.test(r.key); const bonus = r.missed.size ? 10 : 25; r.xp += bonus; const total = r.first.size; const right = [...r.first.values()].filter(Boolean).length;
  store.update((s) => { earn(s, bonus); if (!r.after && !REVISIT.includes(r.key)) progress(s).done[r.key] = todayKey(); });
  const end = r.after?.({ right, total, score: total ? right / total : 0 }) || {};
  const more = r.key.startsWith('own:') ? r.key.split(':') : null; const pack = more && S().packs.find((k) => k.id === more[1]);
  const after = end.next || (pack ? (lessonsIn(pack)[+more[2] + 1] ? [`pack/${pack.id}/${+more[2] + 1}`, 'Next lesson'] : null) : part === 'a' ? [`learn/${n}-b`, 'Part 2'] : part === 'b' ? [`talk/${n}-talk`, 'Now talk'] : null);
  const ids = [...new Set([...r.ids, ...r.missed])]; const rows = ids.filter((id) => !phrase(id).kind); const cards = [...r.missed].filter((id) => phrase(id).kind); const home = end.home || (pack ? [`pack/${pack.id}`, 'Back to the pack'] : [course && lang() === 'es' ? 'scenes' : '', course ? 'Home' : 'Done']);
  render(app, h`<div class="lesson end"><header class="ltop"><a class="icon-btn" href="#/${home[0]}" aria-label="Close">${icon('close')}</a></header><main class="task room"><h1>${r.missed.size ? `${right} of ${total} first time` : 'All right first time'}</h1><p class="lead" style="color:var(--on-room)">+${r.xp} XP${r.missed.size ? '' : `, with ${bonus} for a clean run`}</p>
    ${rows.length ? h`<div class="bub"><ul>${rows.map((id) => h`<li>${hear(phrase(id)[lang()], 'plain')}<span class="grow"><b lang="${lang()}">${phrase(id)[lang()]}</b><br><span class="muted">${phrase(id).en}</span></span>${r.missed.has(id) ? h`<span class="muted">Tomorrow</span>` : icon('check')}</li>`)}</ul></div>` : ''}
    ${cards.length ? h`<div class="bub"><h2>Coming back tomorrow</h2><ul>${cards.map((id) => { const c = phrase(id); return h`<li><span class="grow"><b lang="es">${c.mode === 'conj' ? h`${c.answer} <span class="muted">${c.verb}, ${c.person}</span>` : c.mode === 'spot' ? marked(c.q) : c.q.replace('___', c.answer || c.opts[0])}</b><br><span class="muted">${c.mode === 'spot' ? `${c.opts[0]}. ` : ''}${c.why}</span></span></li>`; })}</ul></div>` : ''}
    ${end.note ? h`<p class="tip">${end.note}</p>` : ''}${course ? h`<p class="tip"><b>Good to know.</b> ${COURSE[+n].tips[lang()]}</p>` : ''}</main><footer class="verdict"><a class="btn quiet" href="#/${home[0]}">${home[1]}</a>${after ? h`<a class="btn primary" href="#/${after[0]}">${after[1]}</a>` : ''}</footer></div>`);
  run = null;
}

/** Handles a click while a lesson is on. Says whether it was for the lesson. */
export async function runClick(t, leave) {
  const d = t.dataset;
  if (d.slow) { say(d.slow, true); return true; }
  if (!run) return false;
  if ('quit' in d) { if (run.at < 3 || await confirmSheet({ title: 'Stop this lesson?', text: 'Your answers so far still count towards today.', action: 'Stop' })) { run = null; leave(); } return true; }
  if ('next' in d) { run.at += 1; step(); }
  else if ('skip' in d) judge(false);
  else if ('check' in d) check();
  else if (d.opt) { const right = d.opt === run.tasks[run.at].id; if (!right) t.classList.add('wrong'); judge(right); }
  else if (d.tile) { run.picked.push(+d.tile); drawSlot(); }
  else if (d.back) { run.picked.splice(+d.back, 1); drawSlot(); }
  else if ('mic' in d) mic(t); else return false;
  return true;
}
export function runSubmit() { if (run?.state === 'ask') check(); }
export function runBackspace() { if (run?.picked?.length && run.state === 'ask') { run.picked.pop(); drawSlot(); } }
