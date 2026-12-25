// The four skills: listening, speaking, reading and writing. The same screens serve the units, the level tests and the MYP tasks.
import { h, render, icon, raw, toast, confirmSheet } from './ui.js';
import { $, $$, S, app, tag, go, hear, head, accents, pct, plural, RING } from './common.js';
import { shuffle } from './coach.js';
import { bestOf, dictation, checkTalk, checkWriting, textType, split } from './marking.js';
import { canSpeak, canListen, canRecord, sayAll, hush, listen, listenOn, recordVoice, whyNot } from './speech.js';
import { SCENES } from './scenes.js';
import { claude, feedback } from './tutor.js';

let job = null;
export const working = () => job;
/**
 * Opens one activity. o = { skill, unit, label, level, test, back: [path, label], onScore(score) → { pts, note, next: [path, label], again }, rubric, draft }.
 * rubric = { letter, name, bands, value, save(n) } adds a self-check. draft = { text, save(text) } keeps writing between visits.
 */
export function openTask(o) {
  stopTask(); const part = o.unit[o.skill]; job = { ...o, part, picked: {}, typed: {}, checked: null, result: null, at: 0, got: [], top: 0, heard: '', why: '', url: null, live: null, tape: null, noTape: false, stopPlay: null, advice: null, ask: null, band: null, self: o.skill === 'speak' && !canListen() };
  if (part.qs) job.order = part.qs.map((q) => shuffle(q.opts)); if (o.skill === 'write') job.text = o.draft?.text || ''; draw();
}
export function stopTask() { if (!job) return; keepDraft(); hush(); job.live?.stop(); job.tape?.stop(); job.ask?.abort(); if (job.url) URL.revokeObjectURL(job.url); job = null; }
const draw = () => ({ read: pageOf, listen: pageOf, write: writePage, speak: speakPage }[job.skill])();
const frame = (label, body, foot, cls = 'page') => render(app, h`<div class="lesson studio">${head(null, label)}<main class="${cls}">${body}</main><footer class="verdict" id="verdict">${foot}</footer></div>`);
const listed = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`);

/* ---------- Scores ---------- */
const cheer = (x) => (x >= 0.9 ? 'Excellent.' : x >= 0.75 ? 'Good work.' : x >= 0.6 ? 'That\'s enough to move on.' : 'Not there yet.');
function settle(score) { job.result = { score, ...(job.onScore(score) || {}) }; }
const verdict = () => h`<section class="bub me result" role="status"><strong>${pct(job.result.score)}</strong><div><b>${cheer(job.result.score)}</b>${job.result.note ? h`<p>${job.result.note}</p>` : ''}${job.result.pts ? h`<p>+${job.result.pts} XP</p>` : ''}</div></section>`;
/** Two ways on. After a weak score, another go comes first. */
function endFoot() {
  const { score, again, next = job.back } = job.result; const weak = score < 0.6 && again !== false; const link = ([path, label], main) => h`<a class="btn ${main ? 'primary' : 'quiet'}" href="#/${path}">${label}</a>`; const retry = (main) => h`<button class="btn ${main ? 'primary' : 'quiet'}" data-st="again">${job.skill === 'write' ? 'Check again' : 'Try again'}</button>`;
  if (again === false) return h`${next[0] === job.back[0] ? '' : link(job.back)}${link(next, true)}`; return weak ? h`${link(next)}${retry(true)}` : h`${retry()}${link(next, true)}`;
}
function selfCheck() {
  const r = job.rubric; if (!r) return ''; const v = r.value; const band = v ? Math.ceil(v / 2) - 1 : job.band ?? null;
  return h`<section class="bub rubric" id="rubric"><h2>Criterion ${r.letter}: how did that go?</h2><p class="muted">Pick the line that sounds most like you, then a mark.</p>${r.bands.map((t, i) => h`<button type="button" class="band" data-band="${i}" aria-pressed="${band === i}"><b>${i * 2 + 1} to ${i * 2 + 2}</b><span>${t}</span></button>${band === i ? h`<div class="row marks">${[i * 2 + 1, i * 2 + 2].map((n) => h`<button type="button" class="btn" data-mark="${n}" aria-pressed="${v === n}">${n}</button>`)}<span class="muted" role="status">${v && Math.ceil(v / 2) - 1 === i ? 'out of 8, saved' : 'out of 8'}</span></div>` : ''}`)}</section>`;
}
/** Words lined up against what was said or typed. Each state has a shape as well as a colour. */
const diff = (r) => h`<p class="diff" lang="es">${r.words.map((w) => h`<span class="${w.accent ? 'near' : w.state}">${w.word}${w.said && w.state !== 'right' ? h`<small>${w.said}</small>` : ''}${w.state === 'missing' ? h`<span class="vh"> (missing)</span>` : ''}</span> `)}</p>`;
function diffNote(r, verb) {
  const miss = r.words.filter((w) => w.state === 'missing').map((w) => w.word.replace(/[.,;:!?¡¿]/g, '')); const wrong = r.words.filter((w) => w.state === 'wrong'); const slips = r.words.filter((w) => w.accent).map((w) => w.word.replace(/[.,;:!?¡¿]/g, ''));
  return [miss.length ? `Missing: ${listed(miss)}.` : '', wrong.length ? `${wrong.length === 1 ? 'One word' : `${wrong.length} words`} ${verb} differently.` : '', slips.length ? `Accents to watch: ${listed(slips)}.` : ''].filter(Boolean).join(' ');
}

/* ---------- Reading and listening ---------- */
const textBlock = (cls = '') => (job.skill === 'read'
  ? h`<article class="bub text ${cls}" lang="es"><h2>${job.part.title}</h2>${job.part.text.map((t) => h`<p>${t}</p>`)}</article>`
  : h`<article class="bub text ${cls}" lang="es">${job.part.lines.map((l) => h`<p>${l.who ? h`<b>${l.who}</b> ` : ''}${l.text} ${hear(l.text, 'tiny')}</p>`)}</article>`);
const player = () => h`<div class="bub me player"><button type="button" class="hear big" data-st="play" aria-label="Play">${icon('play')}</button><div class="grow"><b>${job.part.title}</b><div class="ticks" aria-hidden="true">${job.part.lines.map(() => h`<i></i>`)}</div><div class="row"><div class="seg" role="group" aria-label="Speed"><button type="button" data-speed="" aria-pressed="${!job.slow}">Normal</button><button type="button" data-speed="1" aria-pressed="${!!job.slow}">Slower</button></div></div></div></div>`;
function pageOf() {
  const { part, checked: c, skill } = job; const voice = canSpeak(tag()); const heard = skill === 'listen';
  const questions = part.qs.map((q, i) => h`<fieldset class="q" data-qi="${i}"><legend><span>${i + 1}</span> ${q.q}</legend><div class="opts">${job.order[i].map((o) => { const right = o === q.opts[0]; const mine = job.picked[i] === o; return h`<button type="button" data-pick="${i}" data-value="${o}" aria-pressed="${mine}" class="${c ? (right ? 'right' : mine ? 'wrong' : '') : ''}" ${c ? 'disabled' : ''}>${o}${c && right ? icon('check') : ''}</button>`; })}</div>${c ? h`<p class="why">${q.why}</p>` : ''}</fieldset>`);
  const dict = heard && voice && !job.test && part.dictate.length ? h`<h2 class="sec">Write down what you hear</h2>${part.dictate.map((d, i) => h`<div class="dict"><div class="row"><button type="button" class="hear" data-say="${d}" aria-label="Hear sentence ${i + 1}">${icon('sound')}</button><button type="button" class="btn small" data-slow="${d}">Slower</button></div>${c ? h`<div class="bub">${diff(c.dict[i])}<p class="muted">${diffNote(c.dict[i], 'written') || 'Every word right.'}</p></div>` : h`<div class="typebox"><input lang="es" data-dict="${i}" value="${job.typed[i] || ''}" aria-label="Sentence ${i + 1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type what you hear">${accents()}</div>`}</div>`)}` : '';
  const open = (part.open || []).map((o, i) => h`<div class="q"><h3>${o.q}</h3>${c ? h`<div class="bub"><p lang="es">${job.typed[`o${i}`] || 'You left this one blank.'}</p></div><p class="why">One possible answer, to compare with yours: <span lang="es">${o.model}</span></p>` : h`<div class="typebox"><textarea lang="es" rows="4" data-open="${i}" aria-label="${o.q}" spellcheck="false" placeholder="About ${o.min} words, in Spanish">${job.typed[`o${i}`] || ''}</textarea>${accents()}</div>`}</div>`);
  frame(job.label, h`${heard ? (voice ? player() : h`<p class="tip"><b>No Spanish voice found.</b> There's nothing to play, so here's the text to read instead. For a voice, look for text-to-speech in your device's language or accessibility settings.</p>`) : ''}
    ${heard && voice && !c ? '' : textBlock()}${c ? verdict() : ''}${questions}${dict}${open}${c ? selfCheck() : ''}`, c ? endFoot() : h`<button class="btn primary" data-st="check">Check answers</button>`);
}
function play() {
  if (job.stopPlay) { job.stopPlay(); return; } const me = job; const ticks = $$('.ticks i'); const button = $('[data-st=play]'); const show = (on) => { if (!button.isConnected) return; render(button, icon(on ? 'stop' : 'play')); button.setAttribute('aria-label', on ? 'Stop' : 'Play'); };
  show(true); me.stopPlay = sayAll(me.part.lines, { tag: tag(), slow: me.slow, onLine: (i) => ticks.forEach((t, k) => { t.className = k < i ? 'past' : k === i ? 'on' : ''; }), onEnd: () => { me.stopPlay = null; show(false); ticks.forEach((t) => { t.className = ''; }); } });
}
function checkPage() {
  const { part } = job; const blank = part.qs.findIndex((_, i) => job.picked[i] === undefined); if (blank >= 0) { toast(`Question ${blank + 1} still needs an answer`); $(`[data-qi="${blank}"]`).scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  const right = part.qs.filter((q, i) => job.picked[i] === q.opts[0]).length / part.qs.length; const dict = job.skill === 'listen' && canSpeak(tag()) && !job.test && part.dictate.length ? part.dictate.map((d, i) => dictation(d, job.typed[i] || '')) : null;
  hush(); job.checked = { right, dict: dict || [] }; settle(dict ? right * 0.7 + (dict.reduce((n, d) => n + d.score, 0) / dict.length) * 0.3 : right); draw(); $('.result')?.scrollIntoView({ block: 'center' });
}

/* ---------- Writing ---------- */
const needs = () => { const t = job.part; const r = checkWriting(job.text, t); const used = (k) => k.split('/').some((x) => checkTalk(job.text, { min: 1, keys: [x] }).points[0].met);
  return h`${r.checks.map((c) => h`<li class="${c.ok ? 'ok' : ''}">${c.ok ? icon('check') : RING}<span>${c.kind === 'length' ? `${plural(r.words, 'word')}, aim for ${t.min} to ${t.max}` : c.kind === 'vocab' ? c.label.replace(' from the unit', ' from the list') : c.label}</span></li>`)}${t.vocab.length ? h`<li class="chips" lang="es">${t.vocab.map((k) => h`<span class="${used(k) ? 'on' : ''}">${k.split('/')[0].replace('*', '…')}</span>`)}</li>` : ''}`; };
function writePage() {
  const { part, checked: c } = job;
  frame(job.label, h`<h1>Write ${textType(part.type).name}</h1><div class="bub">${part.task.map((t) => h`<p>${t}</p>`)}</div><ul class="needs" id="needs">${needs()}</ul>
    <div class="typebox big"><textarea id="draft" lang="es" rows="11" aria-label="Your text in Spanish" spellcheck="false" placeholder="Escribe aquí">${job.text}</textarea>${accents()}</div>
    ${c ? h`${verdict()}<div class="bub"><h2>What the checks found</h2><ul class="found">${c.checks.map((x) => h`<li class="${x.ok ? 'ok' : ''}">${icon(x.ok ? 'check' : 'close')}<div><b>${x.label}</b><p>${x.note}</p></div></li>`)}</ul><p class="muted">These rules look at length, tenses, words and layout. They can't tell whether every sentence is right.</p></div>${tutorBox()}
    <details class="bub model"><summary>Compare with a model answer</summary><div lang="es">${part.model.split('\n').map((p) => h`<p>${p}</p>`)}</div></details>${selfCheck()}` : ''}`, c ? endFoot() : h`<button class="btn primary" data-st="check">Check it</button>`);
}
function checkWrite() { const t = $('#draft').value; if (split(t).length < 3) { toast('Write a little more first'); $('#draft').focus(); return; } job.text = t; keepDraft(); if (t !== job.about) job.advice = null; job.checked = checkWriting(t, job.part); settle(job.checked.score); draw(); $('.result').scrollIntoView({ block: 'center' }); }

/* ---------- Speaking ---------- */
const RATE = [[0.4, 'I got stuck'], [0.7, 'I got through it'], [0.95, 'It felt easy']];
const steps = () => [...job.part.say.map((t) => ({ t })), { open: job.part.open }];
const said = (x) => (x >= 0.9 ? 'Clear, every word.' : x >= 0.75 ? 'Good. The marked words need another listen.' : x >= 0.5 ? 'Nearly. Listen again and copy the marked words.' : 'Not yet. Listen once more, then try it slowly.');
function speakPage() {
  const all = steps(); const s = all[job.at]; if (!s) { speakEnd(); return; } const got = job.got[job.at]; const last = job.at === all.length - 1;
  const selfWay = h`${job.why ? h`<p class="tip">${job.why}</p>` : ''}${canRecord() && !job.noTape ? h`<button type="button" class="hear big ${job.tape ? 'live' : ''}" data-st="tape" aria-label="${job.tape ? 'Stop recording' : 'Record yourself'}">${icon(job.tape ? 'stop' : 'mic')}</button><p class="ask mid" aria-live="polite">${job.tape ? 'Recording. Tap to stop.' : job.url ? 'Play it back, next to the original.' : 'Record yourself, then listen back.'}</p>${job.url ? h`<audio controls src="${job.url}"></audio>` : ''}` : h`<p class="ask mid">Say it out loud, then rate yourself honestly.</p>`}
    ${job.url || !canRecord() || job.noTape ? h`<div class="row rate" role="group" aria-label="How did it go?">${RATE.map(([v, n]) => h`<button type="button" class="btn" data-rate="${v}" aria-pressed="${got?.score === v}">${n}</button>`)}</div>` : ''}`;
  let body; const mic = (label) => h`<button type="button" class="hear big ${job.live ? 'live' : ''}" data-st="mic" aria-label="${job.live ? 'Stop' : label}">${icon(job.live ? 'stop' : 'mic')}</button>`;
  if (s.t) body = h`<p class="ask">Say this out loud</p><div class="bub say">${hear(s.t)}<strong lang="es">${s.t}</strong></div>${canSpeak(tag()) ? h`<div class="row"><button type="button" class="btn small" data-slow="${s.t}">Hear it slowly</button></div>` : ''}${job.self ? selfWay : h`${mic('Start speaking')}<p class="ask mid" id="heard" aria-live="polite">${got ? '' : 'Tap, then speak.'}</p>${got?.words ? h`<div class="bub me">${diff(got)}<p>${said(got.now)}</p></div>` : ''}`}`;
  else {
    const o = s.open; const pic = SCENES[job.part.picture]; body = h`${pic ? h`<figure>${raw(pic.svg)}<figcaption class="vh">${pic.alt}</figcaption></figure>` : ''}<div class="bub say">${hear(o.ask)}<div><strong class="ques" lang="es">${o.ask}</strong><small>${o.en}</small></div></div>
      ${job.self ? h`<p class="ask mid">Aim for about ${o.min} words.</p>${selfWay}` : h`${mic('Start your answer')}<p class="ask mid" id="heard" aria-live="polite">${job.live ? 'Listening. Tap when you\'ve finished.' : job.heard ? 'Fix anything the browser misheard, then check it.' : `Aim for about ${o.min} words. Take your time.`}</p><div class="typebox ${job.heard || job.live ? '' : 'off'}"><textarea id="answer" lang="es" rows="4" aria-label="What was heard" spellcheck="false" ${job.live ? 'readonly' : ''}>${job.heard || ''}</textarea></div>`}
      ${got ? h`<div class="bub"><ul class="found">${got.points ? h`<li class="${got.words >= o.min ? 'ok' : ''}">${icon(got.words >= o.min ? 'check' : 'close')}<div><b>${plural(got.words, 'word')}</b><p>Aim for ${o.min} or more.</p></div></li>${got.points.map((p) => h`<li class="${p.met ? 'ok' : ''}">${icon(p.met ? 'check' : 'close')}<div><b lang="es">${p.key.split('/').slice(0, 4).map((k) => k.replace('*', '…')).join(', ')}</b><p>${p.met ? 'Used.' : 'Try working one of these in.'}</p></div></li>`)}` : ''}</ul><p class="why">One possible answer: ${hear(o.model, 'tiny')} <span lang="es">${o.model}</span></p></div>${got.points ? tutorBox() : ''}` : ''}`;
  }
  render(app, h`<div class="lesson studio">${head((job.at + (got ? 1 : 0)) / all.length, job.label)}<main class="task speak">${body}</main><footer class="verdict" id="verdict">${job.self ? (canListen() ? h`<button class="btn quiet" data-st="usemic">Use speech recognition</button>` : '') : h`<button class="btn quiet" data-st="self">Rate myself instead</button>`}${!s.t && !job.self && !got ? h`<button class="btn primary" data-st="checktalk" ${job.heard ? '' : 'disabled'}>Check it</button>` : h`<button class="btn primary" data-st="next" ${got ? '' : 'disabled'}>${last ? 'Finish' : 'Next'}</button>`}</footer></div>`);
}
/** A line keeps its best score, but shows how the latest try went. */
function keep(r) { const old = r.rated ? 0 : job.got[job.at]?.score || 0; job.got[job.at] = { ...r, now: r.score, score: Math.max(old, r.score) }; }
async function micLine() {
  const me = job; const at = job.at; const target = steps()[at].t; const note = $('#heard'); const b = $('[data-st=mic]'); b.disabled = true; b.classList.add('live'); note.textContent = 'Listening…';
  try { const guesses = await listen(tag()); if (job !== me || job.at !== at) return; keep(bestOf(target, guesses)); draw(); $('[data-st=next]')?.focus({ preventScroll: true }); } catch (e) { if (job !== me || job.at !== at) return; failed(e.message); }
}
function failed(error) {
  const why = whyNot(error); if (error === 'no-speech') { draw(); $('#heard').textContent = why; return; }
  job.self = true; job.live = null; job.why = `${why} You can still practise: ${canRecord() && !['not-allowed', 'audio-capture'].includes(error) ? 'record yourself, listen back, and rate how it went.' : 'say it out loud, and rate how it went.'}`; if (['not-allowed', 'audio-capture'].includes(error)) job.noTape = true; draw();
}
function micOpen() {
  const me = job; if (job.live) { job.live.stop(); return; } job.got[job.at] = null; job.heard = '';
  job.live = listenOn(tag(), { onText: (t) => { if (job !== me) return; me.heard = t; const a = $('#answer'); if (a) { a.value = t; a.scrollTop = 1e6; } }, onError: (e) => { if (job === me) { me.live = null; failed(e); } }, onEnd: (t) => { if (job !== me || !me.live) return; me.live = null; me.heard = t; draw(); if (!t) $('#heard').textContent = whyNot('no-speech'); } }); draw();
}
async function tapeToggle() {
  const me = job; if (me.tape) { const t = me.tape; me.tape = null; if (me.url) URL.revokeObjectURL(me.url); me.url = await t.stop(); if (job === me) draw(); return; }
  try { const t = await recordVoice(); if (job !== me) { t.stop(); return; } me.tape = t; me.why = ''; draw(); } catch (e) { if (job === me) { me.noTape = true; me.why = whyNot(e.name === 'NotFoundError' ? 'audio-capture' : 'not-allowed'); draw(); } }
}
function speakEnd() {
  const all = steps(); const lines = job.got.slice(0, -1); const open = job.got.at(-1); const score = (lines.reduce((n, g) => n + g.score, 0) / lines.length) * 0.6 + open.score * 0.4; if (!job.checked) { job.checked = true; settle(score); }
  frame(job.label, h`${verdict()}<div class="bub"><ul class="found">${all.map((s, i) => h`<li class="${job.got[i].score >= 0.6 ? 'ok' : ''}">${icon(job.got[i].score >= 0.6 ? 'check' : 'repeat')}<div><b lang="es">${s.t || s.open.ask}</b><p>${job.got[i].rated ? `You said: ${RATE.find(([v]) => v === job.got[i].score)[1].toLowerCase()}.` : pct(job.got[i].score)}</p></div></li>`)}</ul>${job.got.some((g) => g.rated) ? h`<p class="muted">Some of this is your own rating, so it's as honest as you were.</p>` : ''}</div>${selfCheck()}`, endFoot());
}

/* ---------- Claude, if you've added a key ---------- */
function tutorBox() {
  if (!claude.on) return ''; const t = job.advice;
  if (!t) return h`<div class="row" id="tutor"><button type="button" class="btn" data-st="claude">${icon('wand')} Ask Claude about it</button></div>`;
  if (t === 'wait') return h`<div class="bub" id="tutor" role="status"><p>Claude is reading it. This can take a few seconds.</p><button type="button" class="btn small" data-st="stopclaude">Stop</button></div>`;
  if (t.error) return h`<div class="bub" id="tutor" role="status"><p>${t.error}</p><button type="button" class="btn small" data-st="claude">Try again</button></div>`;
  return h`<div class="bub" id="tutor"><h2>What Claude says</h2><p>${t.summary}</p>${t.strengths.length ? h`<ul class="found">${t.strengths.map((x) => h`<li class="ok">${icon('check')}<div><p>${x}</p></div></li>`)}</ul>` : ''}${t.fixes.length ? h`<h3>To fix</h3><ul class="fixes">${t.fixes.map((f) => h`<li><s lang="es">${f.said}</s> <b lang="es">${f.better}</b><p>${f.why}</p></li>`)}</ul>` : ''}<p><b>Next:</b> ${t.next}</p><p class="muted">Claude can be wrong. If something looks odd, check it with a teacher.</p></div>`;
}
async function askClaude() {
  const me = job; const p = job.part; const speak = job.skill === 'speak'; job.about = speak ? job.heard : job.text; job.advice = 'wait'; job.ask = new AbortController(); swapTutor();
  try { const r = await feedback({ skill: job.skill, level: job.level, accent: S().settings.accent, task: speak ? `${p.open.ask} (${p.open.en}) About ${p.open.min} words.` : `${p.task.join('\n')}\nText type: ${textType(p.type).name}. ${p.min} to ${p.max} words.`, answer: job.about }, job.ask.signal); if (job === me) { me.advice = r; swapTutor(); } } catch (e) { if (job === me) { me.advice = e.name === 'AbortError' ? null : { error: e.message }; swapTutor(); } }
}
function swapTutor() { const old = $('#tutor'); if (!old) return; const box = document.createElement('div'); render(box, tutorBox()); old.replaceWith(...box.childNodes); }

/* ---------- Events ---------- */
export async function studioClick(t) {
  if (!job) return false; const d = t.dataset;
  if ('quit' in d) { const back = job.back[0]; const busy = !job.checked && (Object.keys(job.picked).length > 1 || job.got.length > 1); if (busy && !await confirmSheet({ title: 'Leave this activity?', text: 'Your answers here won\'t be kept.', action: 'Leave' })) return true; stopTask(); go(back); return true; }
  if (d.pick) { job.picked[d.pick] = d.value; $$(`[data-pick="${d.pick}"]`).forEach((b) => b.setAttribute('aria-pressed', b === t)); return true; }
  if ('speed' in d) { job.slow = !!d.speed; job.stopPlay?.(); $$('[data-speed]').forEach((b) => b.setAttribute('aria-pressed', b === t)); return true; }
  if (d.rate) { keep({ score: +d.rate, rated: true }); draw(); return true; }
  if (d.band) { job.band = +d.band; if (job.rubric.value) job.rubric.value = null; redoRubric(); return true; }
  if (d.mark) { job.rubric.value = +d.mark; job.rubric.save(+d.mark); redoRubric(); return true; }
  const run = { play, check: () => (job.skill === 'write' ? checkWrite() : checkPage()), again: () => { if (job.skill === 'write') { checkWrite(); return; } openTask({ ...job }); scrollTo(0, 0); }, mic: () => (steps()[job.at].t ? micLine() : micOpen()), tape: tapeToggle, self: () => { job.live?.stop(); job.live = null; job.self = true; job.why = ''; job.got[job.at] = null; draw(); }, usemic: () => { job.self = false; job.why = ''; job.got[job.at] = null; draw(); },
    next: () => { job.at += 1; job.heard = ''; if (job.url) URL.revokeObjectURL(job.url); job.url = null; draw(); scrollTo(0, 0); }, checktalk: () => { job.heard = $('#answer').value; job.advice = null; keep(checkTalk(job.heard, job.part.open)); draw(); $('[data-st=next]').focus({ preventScroll: true }); }, claude: askClaude, stopclaude: () => job.ask?.abort() }[d.st];
  if (!run) return false; run(); return true;
}
function redoRubric() { const box = document.createElement('div'); render(box, selfCheck()); $('#rubric').replaceWith(box.firstElementChild); }
// Writing is saved a moment after you stop typing, and at once if you leave.
let later = null;
function keepDraft() { if (!later) return; clearTimeout(later); later = null; job?.draft?.save(job.text); }
addEventListener('pagehide', keepDraft);
export function studioInput(e) {
  if (!job) return; const t = e.target; if (t.dataset.dict) job.typed[t.dataset.dict] = t.value; if (t.dataset.open) job.typed[`o${t.dataset.open}`] = t.value;
  if (t.id === 'answer') { job.heard = t.value; const b = $('[data-st=checktalk]'); if (b) b.disabled = !t.value.trim(); }
  if (t.id === 'draft') { job.text = t.value; clearTimeout(later); later = setTimeout(() => { if ($('#needs')) render($('#needs'), needs()); keepDraft(); }, 250); }
}
