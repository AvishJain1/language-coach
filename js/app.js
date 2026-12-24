import { $, $$, h, render, icon, toast, sheet, menu, download, pickFiles, applyTheme, segmented, isTyping, registerServiceWorker, confirmSheet } from './ui.js';
import { createStore } from './store.js';
import { todayKey } from './dates.js';
import { LANGS, COURSE, phrase } from './course.js';
import { emptyState, migrate, progress, words, plain, bare, mark, heard, record, due, daysInRow, options, tiles, lesson, reviewTasks, partIds, nextUp, shuffle } from './coach.js';
import { canSpeak, speak, canListen, listen } from './speech.js';

const store = createStore({ key: 'parley.v1', empty: emptyState, migrate });
const S = () => store.get();
const L = () => LANGS[S().lang];
const app = $('#app');
const go = (path) => { if (location.hash !== `#/${path}`) history.pushState(null, '', `#/${path}`); scrollTo(0, 0); route(); };
const say = (text, slow = S().settings.slow) => speak(text, L().tag, slow);
const hear = (text, cls = '') => (canSpeak(L().tag) ? h`<button type="button" class="hear ${cls}" data-say="${text}" aria-label="Hear it">${icon('sound')}</button>` : '');

/* ---------- Home ---------- */
function choose() {
  render(app, h`<div class="shell room"><header class="top"><span class="brand">Parley</span></header><h1>Who do you want to talk to?</h1><p class="lead">Learn the phrases, then use them in a conversation. Eight everyday situations, about five minutes a lesson.</p>
    <div class="pick">${Object.entries(LANGS).map(([k, l]) => h`<button data-lang="${k}" lang="${k}"><b>${l.hi}</b>${l.own}</button>`)}</div></div>`);
}
function chrome(body) {
  render(app, h`<div class="shell room"><header class="top"><a class="brand" href="#/">Parley</a><button class="lang" id="lang" aria-label="Language: ${L().name}">${L().own}${icon('down')}</button><a class="icon-btn" href="#/phrases" aria-label="Phrasebook" title="Phrasebook">${icon('book')}</a><button class="icon-btn" id="settings" aria-label="Settings" title="Settings">${icon('gear')}</button></header>${body}</div>`);
}
function home() {
  const s = S(); const p = progress(s); const next = nextUp(s); const n = due(s).length; const today = s.days[todayKey()] || 0; const goal = s.settings.goal; const run = daysInRow(s);
  const fresh = !Object.keys(p.phrases).length;
  const link = (u, part, label) => { const key = `${u.n}-${part}`; return h`<a href="#/${part === 'talk' ? 'talk' : 'learn'}/${key}" class="${key === next ? 'next' : ''}">${p.done[key] ? icon('check') : ''}${label}${p.done[key] ? h`<span class="vh">, done</span>` : ''}</a>`; };
  chrome(h`<h1 lang="${s.lang}">${L().hi}</h1><p class="lead">${fresh ? 'Start with the first bubble. Learn ten phrases, then talk your way through the scene.' : next ? `Next: ${COURSE[+next.split('-')[0]].title.toLowerCase()}.` : 'You’ve been through every scene. Reviews will keep it all fresh.'}</p>
    <div class="today"><div class="dots" role="img" aria-label="${today} of ${goal} answers today">${Array.from({ length: 5 }, (_, i) => h`<i class="${today >= ((i + 1) * goal) / 5 ? 'on' : ''}"></i>`)}</div><p>${today >= goal ? 'Goal met today' : `${goal - today} answers to go today`}${run > 1 ? `, ${run} days in a row` : ''}</p>${n ? h`<a class="btn primary" href="#/review">Review ${n} ${n === 1 ? 'phrase' : 'phrases'}</a>` : ''}</div>
    <div class="thread">${COURSE.map((u) => h`<section class="bub unit ${u.n % 2 ? 'me' : ''}"><h2>${u.title}</h2><p>${u.about}</p><div class="acts">${link(u, 'a', 'Part 1')}${link(u, 'b', 'Part 2')}${link(u, 'talk', 'Talk')}</div></section>`)}</div>`);
}

/* ---------- Lessons ---------- */
let run = null;
const opts = () => ({ lang: S().lang, voice: canSpeak(L().tag), speak: S().settings.speak && canListen() });
function begin(key, ids, tasks) { run = { key, ids, tasks, at: 0, total: tasks.length, missed: new Set(), first: new Map(), state: 'ask' }; step(); }
const head = (pct) => h`<header class="ltop"><button class="icon-btn" data-quit aria-label="Stop">${icon('close')}</button><div class="track" role="progressbar" aria-label="Lesson progress" aria-valuenow="${Math.round(pct * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct * 100}%"></i></div></header>`;
const TASKS = {
  meet: (p, t) => h`<p class="ask">New phrase</p><div class="bub say">${hear(t)}<div><strong lang="${S().lang}">${t}</strong><small>${p.en}</small></div></div>`,
  choose: (p) => h`<p class="ask">How do you say this?</p><div class="bub say"><strong>${p.en}</strong></div>${optList(p, S().lang)}`,
  read: (p, t) => h`<p class="ask">What does this mean?</p><div class="bub say">${hear(t)}<strong lang="${S().lang}">${t}</strong></div>${optList(p, 'en')}`,
  listen: (p, t) => h`<p class="ask">What did you hear?</p><div class="row" style="gap:16px">${hear(t, 'big')}<button type="button" class="btn small" data-slow="${t}">Slower</button></div>${optList(p, 'en')}`,
  build: (p) => h`<p class="ask">Put it together</p><div class="bub say"><strong>${p.en}</strong></div><div class="slot" aria-label="Your answer" aria-live="polite"></div><div class="tiles">${run.tiles.map((w, i) => h`<button type="button" class="tile" data-tile="${i}" lang="${S().lang}">${w}</button>`)}</div>`,
  type: (p) => h`<p class="ask">Write it in ${L().name}</p><div class="bub say"><strong>${p.en}</strong></div><form class="typebox" id="tf"><input name="t" lang="${S().lang}" aria-label="Your answer in ${L().name}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type here"><div class="accents">${[...L().accents].map((c) => h`<button type="button" data-char="${c}" tabindex="-1">${c}</button>`)}</div></form>`,
  speak: (p, t) => h`<p class="ask">Say it out loud</p><div class="bub say">${hear(t)}<div><strong lang="${S().lang}">${t}</strong><small>${p.en}</small></div></div><button type="button" class="hear big" data-mic aria-label="Start speaking" style="margin:0 auto">${icon('mic')}</button><p id="heard" class="ask" style="text-align:center;min-height:28px" aria-live="polite"></p>`,
};
const optList = (p, col) => h`<div class="opts">${run.opts.map((o, i) => h`<button type="button" data-opt="${o.id}" lang="${col}"><kbd>${i + 1}</kbd>${o[col]}</button>`)}</div>`;

function step() {
  const t = run.tasks[run.at];
  if (!t) { finish(); return; }
  const p = phrase(t.id); const text = p[S().lang];
  Object.assign(run, { state: 'ask', picked: [], opts: t.kind === 'choose' ? options(p, S().lang) : ['read', 'listen'].includes(t.kind) ? options(p, 'en') : [], tiles: t.kind === 'build' ? tiles(p, S().lang) : [] });
  render(app, h`<div class="lesson">${head(run.at / run.tasks.length)}<main class="task">${TASKS[t.kind](p, text)}</main><footer class="verdict" id="verdict">${foot(t)}</footer></div>`);
  if (t.kind === 'meet' || t.kind === 'listen') say(text);
  $('#tf input')?.focus();
}
const foot = (t) => (t.kind === 'meet' ? h`<button class="btn primary" data-next>Got it</button>` : t.kind === 'build' || t.kind === 'type' ? h`<button class="btn quiet" data-skip>I don't know</button><button class="btn primary" data-check>Check</button>` : h`<button class="btn quiet" data-skip>${t.kind === 'speak' ? "Can't speak now" : "I don't know"}</button>`);

function judge(right, note = '') {
  if (run.state !== 'ask') return;
  run.state = 'told';
  const t = run.tasks[run.at]; const p = phrase(t.id); const text = p[S().lang];
  if (!run.first.has(t.id)) run.first.set(t.id, right); else if (!right) run.first.set(t.id, false);
  // Only the last kind of question in a lesson proves you know it, so that one sets the level.
  store.update((s) => { if (right && !['type', 'speak'].includes(t.kind) && run.key !== 'review') s.days[todayKey()] = (s.days[todayKey()] || 0) + 1; else record(s, t.id, right); });
  if (!right) { run.missed.add(t.id); if (run.tasks.filter((x) => x.id === t.id && x.again).length < 2) run.tasks.push({ ...t, again: true }); }
  $$('.opts button, .tile, .typebox input, [data-mic]').forEach((b) => { b.disabled = true; });
  $(`[data-opt="${t.id}"]`)?.classList.add('right');
  const v = $('#verdict');
  v.className = `verdict ${right ? 'yes' : 'no'}`;
  render(v, h`${hear(text, 'plain')}<div class="grow" role="status"><b>${right ? (note ? 'Nearly perfect' : shuffle(['Right', 'Exactly', 'That’s it', 'Yes'])[0]) : 'Not quite'}</b><div>${note || (right && t.kind !== 'listen' && t.kind !== 'read' ? '' : h`<span lang="${S().lang}">${text}</span> ${t.kind === 'listen' || t.kind === 'read' || !right ? h`<span class="muted">${p.en}</span>` : ''}`)}</div></div><button class="btn primary" data-next>Continue</button>`);
  $('[data-next]').focus();
  if (t.kind !== 'speak') say(text);
}
function check() {
  const t = run.tasks[run.at]; const answer = phrase(t.id)[S().lang];
  if (t.kind === 'build') { if (!run.picked.length) return; judge(plain(run.picked.map((i) => run.tiles[i]).join(' ')) === plain(answer)); return; }
  const typed = $('#tf input').value;
  if (!typed.trim()) return;
  const m = mark(typed, answer);
  judge(m !== 'wrong', { accents: h`Watch the accents: <b lang="${S().lang}" style="font-size:inherit">${answer}</b>`, typo: h`Small slip: <b lang="${S().lang}" style="font-size:inherit">${answer}</b>` }[m]);
}
function drawSlot() {
  render($('.slot'), run.picked.map((i, k) => h`<button type="button" class="tile" data-back="${k}" lang="${S().lang}">${run.tiles[i]}</button>`));
  $$('.tiles .tile').forEach((b) => b.classList.toggle('used', run.picked.includes(+b.dataset.tile)));
}
async function mic(b) {
  const t = run; const at = run.at; const answer = phrase(run.tasks[at].id)[S().lang];
  b.disabled = true; $('#heard').textContent = 'Listening…';
  try {
    const guesses = await listen(L().tag);
    if (run !== t || run.at !== at) return;
    const best = Math.max(...guesses.map((g) => heard(g, answer)));
    if (best >= 0.75) judge(true); else { $('#heard').textContent = `Heard “${guesses[0]}”. Try once more.`; b.disabled = false; t.tries = (t.tries || 0) + 1; if (t.tries > 2) { t.tries = 0; judge(false); } }
  } catch (e) { if (run === t && $('#heard')) { $('#heard').textContent = e.message === 'not-allowed' ? 'Microphone blocked in your browser’s settings.' : 'Didn’t catch that. Tap to try again.'; b.disabled = false; } }
}
function finish() {
  const r = run; const [n, part] = r.key.split('-');
  if (r.key !== 'review') store.update((s) => { progress(s).done[r.key] = todayKey(); });
  const right = [...r.first.values()].filter(Boolean).length;
  const after = part === 'a' ? [`learn/${n}-b`, 'Part 2'] : part === 'b' ? [`talk/${n}-talk`, 'Now talk'] : null;
  render(app, h`<div class="lesson end"><header class="ltop"><a class="icon-btn" href="#/" aria-label="Close">${icon('close')}</a></header><main class="task room"><h1>${r.missed.size ? `${right} of ${r.first.size} first time` : 'All right first time'}</h1>
    <div class="bub"><ul>${r.ids.map((id) => h`<li>${hear(phrase(id)[S().lang], 'plain')}<span class="grow"><b lang="${S().lang}">${phrase(id)[S().lang]}</b><br><span class="muted">${phrase(id).en}</span></span>${r.missed.has(id) ? h`<span class="muted">Tomorrow</span>` : icon('check')}</li>`)}</ul></div>
    ${r.key !== 'review' ? h`<p class="tip"><b>Good to know.</b> ${COURSE[+n].tips[S().lang]}</p>` : ''}</main><footer class="verdict"><a class="btn quiet" href="#/">Home</a>${after ? h`<a class="btn primary" href="#/${after[0]}">${after[1]}</a>` : ''}</footer></div>`);
  run = null;
}

/* ---------- Conversations ---------- */
let chat = null;
function talk(n) { chat = { n, at: 0, wrong: 0, lines: [], key: Symbol('talk') }; run = null; advance(); }
function drawTalk(extra, foot2 = '') {
  const u = COURSE[chat.n];
  render(app, h`<div class="lesson">${head(chat.at / u.talk.length)}<main class="talk" aria-live="polite"><p class="tip">${u.scene}</p>${chat.lines.map((l) => h`<div class="bub ${l.who === 'me' ? 'me' : ''}"><button type="button" data-say="${l.p[S().lang]}" lang="${S().lang}">${l.p[S().lang]}</button>${l.open ? h`<small>${l.p.en}</small>` : ''}</div>`)}${extra}</main><footer class="verdict" style="padding-top:4px">${foot2}</footer></div>`);
  $('.talk').scrollTop = 1e6; scrollTo(0, 1e6);
}
function advance() {
  const u = COURSE[chat.n]; const line = u.talk[chat.at]; const me = chat;
  if (!line) {
    store.update((s) => { progress(s).done[`${chat.n}-talk`] = todayKey(); });
    const more = COURSE[chat.n + 1];
    drawTalk(h`<p class="tip"><b>${chat.wrong ? 'You made it through.' : 'Fluent.'}</b> ${chat.wrong ? 'Run it again to do it without a slip.' : 'Not one wrong reply.'}</p>`, h`<button class="btn quiet" data-again>Again</button>${more ? h`<a class="btn primary" href="#/learn/${more.n}-a">Next: ${more.title}</a>` : h`<a class="btn primary" href="#/">Done</a>`}`);
    return;
  }
  const p = u.phrases[line.i];
  if (line.who === 'them') {
    drawTalk(h`<div class="bub"><span class="typing" role="img" aria-label="Typing"><i></i><i></i><i></i></span></div>`);
    setTimeout(() => { if (chat !== me) return; chat.lines.push({ who: 'them', p, open: false }); chat.at += 1; say(p[S().lang]); advance(); }, 750);
    return;
  }
  // Wrong replies come from the same unit, so they sound plausible.
  chat.opts ||= options(p, S().lang, Math.random, 3);
  drawTalk('', h`<div style="width:100%"><p class="ask" style="font-weight:650;margin-bottom:10px;color:var(--on-room)">Say: ${p.en}</p><div class="opts">${chat.opts.map((o, i) => h`<button type="button" data-reply="${o.id}" lang="${S().lang}"><kbd>${i + 1}</kbd>${o[S().lang]}</button>`)}</div></div>`);
}
function reply(b) {
  const p = COURSE[chat.n].phrases[COURSE[chat.n].talk[chat.at].i];
  const right = b.dataset.reply === p.id;
  store.update((s) => { if (right) s.days[todayKey()] = (s.days[todayKey()] || 0) + 1; else record(s, p.id, false); });
  if (!right) { chat.wrong += 1; b.classList.add('wrong'); b.disabled = true; toast(`That means “${phrase(b.dataset.reply).en}”`); return; }
  chat.lines.push({ who: 'me', p }); chat.at += 1; chat.opts = null; say(p[S().lang]);
  advance();
}

/* ---------- Phrasebook and settings ---------- */
let q = '';
function phrases() {
  const p = progress(S()).phrases;
  chrome(h`<h1>Phrasebook</h1><input type="search" id="q" value="${q}" placeholder="Search in English or ${L().name}" aria-label="Search phrases"><div id="pl"></div>`);
  const draw = () => {
    const hit = (x) => bare(`${x.en} ${x[S().lang]}`).includes(bare(q));
    const units = COURSE.map((u) => [u, u.phrases.filter(hit)]).filter(([, l]) => l.length);
    render($('#pl'), units.length ? units.map(([u, l]) => h`<h2 class="sec">${u.title}</h2><div class="book">${l.map((x) => { const k = p[x.id]?.level || 0; return h`<div><span class="grow"><b lang="${S().lang}">${x[S().lang]}</b><span>${x.en}</span></span><span class="lvl" role="img" aria-label="Level ${k} of 5">${[1, 2, 3, 4, 5].map((i) => h`<i class="${i <= k ? 'on' : ''}"></i>`)}</span>${hear(x[S().lang], 'plain')}</div>`; })}</div>`) : h`<p class="lead" style="margin-top:20px;color:var(--on-room)">No phrase matches.</p>`);
  };
  draw();
  $('#q').addEventListener('input', (e) => { q = e.target.value; draw(); });
}
function settingsSheet() {
  const s = S().settings;
  const sh = sheet({ title: 'Settings', body: h`<div class="settings"><div class="setting"><b>Theme</b>${segmented('theme', s.theme, [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}</div><div class="setting"><b>Answers a day</b>${segmented('goal', s.goal, [[10, '10'], [20, '20'], [40, '40'], [80, '80']])}</div>
    <label class="setting"><b>Speak slowly</b><input type="checkbox" name="slow" ${s.slow ? 'checked' : ''}></label>
    ${canSpeak(L().tag) ? '' : h`<div class="setting"><div><b>No ${L().name} voice found</b><p>Phrases can't be read aloud until one is installed. Look for text-to-speech in your device's language or accessibility settings.</p></div></div>`}
    ${canListen() ? h`<label class="setting"><div><b>Speaking exercises</b><p>Uses your browser's speech recognition, which may send your voice to the browser's maker and needs a connection.</p></div><input type="checkbox" name="speak" ${s.speak ? 'checked' : ''}></label>` : ''}
    <div class="setting"><div><b>Backup</b><p>Progress lives only in this browser.</p></div><div class="row"><button class="btn small" data-x="b">Back up</button><button class="btn small" data-x="r">Restore</button></div></div></div>`, onClose: () => route() });
  sh.el.addEventListener('change', (e) => store.update((st) => { st.settings[e.target.name] = e.target.checked; }));
  sh.el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-seg]'); const x = e.target.closest('[data-x]')?.dataset.x;
    if (b) { const k = b.dataset.seg; store.update((st) => { st.settings[k] = k === 'goal' ? +b.dataset.value : b.dataset.value; }); $$(`[data-seg=${k}]`, sh.el).forEach((y) => y.setAttribute('aria-pressed', y === b)); applyTheme(S().settings.theme); }
    if (x === 'b') download(`parley-backup-${todayKey()}.json`, JSON.stringify(S()));
    if (x === 'r') { const [f] = await pickFiles('.json,application/json'); if (!f) return; try { const d = JSON.parse(await f.text()); if (!d.prog || !d.days) throw new Error(); store.replace(d); sh.close(); toast('Backup restored', { action: 'Undo', onAction: () => { store.undo(); route(); } }); } catch { toast("That file isn't a Parley backup"); } }
  });
}

/* ---------- Events ---------- */
app.addEventListener('click', async (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  const d = t.dataset;
  if (d.lang) { store.update((s) => { s.lang = d.lang; }); go(''); }
  if (t.id === 'lang') menu(t, Object.entries(LANGS).map(([k, l]) => ({ label: `${l.own} (${l.name})`, icon: k === S().lang ? 'check' : null, run: () => { store.update((s) => { s.lang = k; }); route(); } })));
  if (t.id === 'settings') settingsSheet();
  if (d.say) { if (chat && t.closest(".talk")) { const small = t.parentElement.querySelector("small"); const l = chat.lines[$$(".talk .bub").indexOf(t.parentElement)]; l.open = !small; if (small) small.remove(); else t.insertAdjacentHTML("afterend", `<small>${l.p.en}</small>`); } say(d.say); }
  if (d.slow) say(d.slow, true);
  if ('quit' in d) { if (!run || run.at < 3 || await confirmSheet({ title: 'Stop this lesson?', text: 'Your answers so far still count towards today.', action: 'Stop' })) { run = null; go(''); } }
  if ('next' in d) { run.at += 1; step(); }
  if ('skip' in d) judge(false);
  if ('check' in d) check();
  if (d.opt) { if (d.opt !== run.tasks[run.at].id) t.classList.add('wrong'); judge(d.opt === run.tasks[run.at].id); }
  if (d.tile) { run.picked.push(+d.tile); drawSlot(); }
  if (d.back) { run.picked.splice(+d.back, 1); drawSlot(); }
  if (d.char) { const i = $('#tf input'); i.setRangeText(d.char, i.selectionStart, i.selectionEnd, 'end'); i.focus(); }
  if ('mic' in d) mic(t);
  if (d.reply) reply(t);
  if ('again' in d) talk(chat.n);
});
app.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-char]')) e.preventDefault(); });
app.addEventListener('submit', (e) => { e.preventDefault(); if (run?.state === 'ask') check(); });
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e)) return;
  if ('1234'.includes(e.key)) $$('.opts button:not(:disabled)').find((b) => b.firstElementChild.textContent === e.key)?.click();
  if (e.key === 'Enter' && !e.target.closest?.('button, a')) { e.preventDefault(); ($('[data-next]') || $('[data-check]'))?.click(); }
  if (e.key === 'Backspace' && run?.picked?.length && run.state === 'ask') { run.picked.pop(); drawSlot(); }
});
function route() {
  applyTheme(S().settings.theme);
  chat = null;
  document.body.style.overflow = '';
  if (!LANGS[S().lang]) { choose(); return; }
  const [, view, key = ''] = location.hash.split('/');
  const [n, part] = key.split('-');
  if (view === 'learn' && COURSE[n] && ['a', 'b'].includes(part)) { const ids = partIds(n, part); const seen = progress(S()).phrases; begin(key, ids, lesson(ids, { ...opts(), fresh: (id) => !seen[id] })); }
  else if (view === 'talk' && COURSE[n]) talk(+n);
  else if (view === 'review') { const ids = due(S()).slice(0, 15); if (ids.length) begin('review', ids, reviewTasks(ids, opts())); else go(''); }
  else { run = null; if (view === 'phrases') phrases(); else home(); }
}
addEventListener('popstate', () => { scrollTo(0, 0); route(); });
addEventListener('store:save-error', () => toast("This browser is out of space, so progress isn't being saved."));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(S().settings.theme));
globalThis.speechSynthesis?.addEventListener?.('voiceschanged', () => { if (!run && !chat && !$('dialog') && S().lang && location.hash.startsWith('#/phrases')) phrases(); });
route();
registerServiceWorker();
