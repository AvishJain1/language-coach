import { h, render, icon, toast, sheet, menu, download, pickFiles, applyTheme, segmented, isTyping, registerServiceWorker } from './ui.js';
import { $, $$, store, S, L, tag, app, plural, go, onRoute, say, hear, chrome, head, worked, typeChar } from './common.js';
import { todayKey } from './dates.js';
import { LANGS, COURSE, phrase, setOwn } from './course.js';
import './cards.js';
import { STARTER, readLines, toLines, withPhrases, makePack, asPhrases, lessonsIn, packFile, openPack } from './packs.js';
import { progress, bare, record, due, options, lesson, reviewTasks, partIds, nextUp, worth, earn, mistakes, mistakeTasks } from './coach.js';
import { canSpeak, canListen, voiceTag, hush } from './speech.js';
import { MODELS } from './claude.js';
import { claude } from './tutor.js';
import { UNITS } from './ladder.js';
import { begin, running, stopRun, runClick, runSubmit, runBackspace } from './run.js';
import { working, stopTask, studioClick, studioInput } from './studio.js';
import { todayBlock, courseHome, unitPage, activity, place, placing, stopPlacing, testPage, testPart, levelsClick } from './levels.js';
import { tensesPage, guidePage, drill, tensesClick } from './tenses.js';
import { mypPage, mypTask, mypClick } from './myp.js';
import { setupTour, tourRow } from './tour.js';
import { TOUR } from './steps.js';

const syncPacks = () => setOwn(asPhrases(S().packs));
store.subscribe(syncPacks); syncPacks();
const spanish = () => S().lang === 'es';
/** Where the eight situations and your packs live: on their own page for Spanish, and at home for the others. */
const base = () => (spanish() ? 'scenes' : '');

/* ---------- Home ---------- */
function choose() {
  render(app, h`<div class="shell room"><header class="top"><span class="brand">Parley</span></header><h1>Who do you want to talk to?</h1><p class="lead">Spanish goes all the way from A1 to C2, with listening, speaking, reading and writing. French, German and Italian cover eight everyday situations.</p>
    <div class="pick">${Object.entries(LANGS).map(([k, l]) => h`<button data-lang="${k}" lang="${k}"><b>${l.hi}</b>${l.own}</button>`)}</div></div>`);
}
function scenes() {
  const s = S(); const p = progress(s); const next = nextUp(s); const fresh = !COURSE.some((u) => u.phrases.some((x) => p.phrases[x.id])); const packs = s.packs.filter((k) => k.lang === s.lang);
  const link = (u, part, label) => { const key = `${u.n}-${part}`; return h`<a href="#/${part === 'talk' ? 'talk' : 'learn'}/${key}" class="${key === next ? 'next' : ''}">${p.done[key] ? icon('check') : ''}${label}${p.done[key] ? h`<span class="vh">, done</span>` : ''}</a>`; };
  chrome(h`${spanish() ? h`<h1>Everyday Spanish</h1>` : h`<h1 lang="${s.lang}">${L().hi}</h1>`}<p class="lead">${fresh ? `${spanish() ? 'Eight situations to get you talking, whatever your level. ' : ''}Start with the first bubble. Learn ten phrases, then talk your way through the scene.` : next ? `Next: ${COURSE[+next.split('-')[0]].title.toLowerCase()}.` : 'You\'ve been through every scene. Reviews will keep it all fresh.'}</p>${spanish() ? '' : todayBlock()}
    <div class="thread">${COURSE.map((u) => h`<section class="bub unit ${u.n % 2 ? 'me' : ''}"><h2>${u.title}</h2><p>${u.about}</p><div class="acts">${link(u, 'a', 'Part 1')}${link(u, 'b', 'Part 2')}${link(u, 'talk', 'Talk')}</div></section>`)}</div>
    <h2 class="sec">Your packs</h2><p class="lead">Phrases you choose, with the same lessons and reviews.</p><div class="packs">${packs.map((k) => h`<a href="#/pack/${k.id}"><b>${k.title}</b><span>${plural(k.phrases.length, 'phrase')}</span></a>`)}</div><div class="row wrap" style="margin-top:14px"><button class="btn" data-pack="new">Make a pack</button><button class="btn" data-pack="open">Open a pack file</button>${s.lang === STARTER.lang && !packs.some((k) => k.title === STARTER.title) ? h`<button class="btn" data-pack="starter">Add 30 starter words</button>` : ''}</div>
    ${spanish() ? '' : h`<p class="tip after">The full course from A1 to C2, the tense drills and the MYP track are in Spanish only for now.</p>`}`, 'scenes');
}
const opts = () => { const seen = progress(S()).phrases; return { lang: S().lang, voice: canSpeak(tag()), speak: S().settings.speak && canListen(), fresh: (id) => !seen[id] }; };

/* ---------- Conversations ---------- */
let chat = null;
function talk(n) { chat = { n, at: 0, wrong: 0, lines: [], key: Symbol('talk') }; advance(); }
function drawTalk(extra, foot = '') {
  const u = COURSE[chat.n];
  render(app, h`<div class="lesson">${head(chat.at / u.talk.length)}<main class="talk" aria-live="polite"><p class="tip">${u.scene}</p>${chat.lines.map((l) => h`<div class="bub ${l.who === 'me' ? 'me' : ''}"><button type="button" data-say="${l.p[S().lang]}" lang="${S().lang}">${l.p[S().lang]}</button>${l.open ? h`<small>${l.p.en}</small>` : ''}</div>`)}${extra}</main><footer class="verdict" style="padding-top:4px">${foot}</footer></div>`);
  $('.talk').scrollTop = 1e6; scrollTo(0, 1e6);
}
function advance() {
  const u = COURSE[chat.n]; const line = u.talk[chat.at]; const me = chat;
  if (!line) {
    store.update((s) => { progress(s).done[`${chat.n}-talk`] = todayKey(); });
    const more = COURSE[chat.n + 1];
    drawTalk(h`<p class="tip"><b>${chat.wrong ? 'You made it through.' : 'Fluent.'}</b> ${chat.wrong ? 'Run it again to do it without a slip.' : 'Not one wrong reply.'}</p>`, h`<button class="btn quiet" data-again>Again</button>${more ? h`<a class="btn primary" href="#/learn/${more.n}-a">Next: ${more.title}</a>` : h`<a class="btn primary" href="#/${base()}">Done</a>`}`);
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
  store.update((s) => { if (right && !b.parentElement.querySelector('.wrong')) earn(s, worth('reply')); if (right) worked(s); else record(s, p.id, false); });
  if (!right) { chat.wrong += 1; b.classList.add('wrong'); b.disabled = true; toast(`That means “${phrase(b.dataset.reply).en}”`); return; }
  chat.lines.push({ who: 'me', p }); chat.at += 1; chat.opts = null; say(p[S().lang]);
  advance();
}
/** Tapping something said in a conversation shows what it means. */
function gloss(t) { const small = t.parentElement.querySelector('small'); const l = chat.lines[$$('.talk .bub').indexOf(t.parentElement)]; l.open = !small; if (small) small.remove(); else { const s = document.createElement('small'); s.textContent = l.p.en; t.after(s); } }

/* ---------- Your packs ---------- */
function packPage(id) {
  const k = S().packs.find((x) => x.id === id); if (!k || k.lang !== S().lang) { go(base()); return; }
  const p = progress(S()); const parts = lessonsIn(k);
  chrome(h`<h1>${k.title}</h1><p class="lead">${plural(k.phrases.length, 'phrase')} in ${LANGS[k.lang].name}.</p><div class="bub unit wide"><div class="acts">${parts.map((_, i) => { const done = p.done[`own:${id}:${i}`]; return h`<a href="#/pack/${id}/${i}" class="${done || parts.slice(0, i).some((__, j) => !p.done[`own:${id}:${j}`]) ? '' : 'next'}">${done ? icon('check') : ''}${parts.length > 1 ? `Lesson ${i + 1}` : 'Start'}</a>`; })}</div></div>
    <div class="row wrap"><button class="btn" data-pack="edit" data-id="${id}">Edit</button><button class="btn" data-pack="save" data-id="${id}">Save as a file</button><button class="btn" data-pack="delete" data-id="${id}">Delete</button></div>${bookRows(k.phrases.map((x) => phrase(x.id)).filter(Boolean))}`, 'scenes');
}
function packSheet(k) {
  const sh = sheet({ title: k ? 'Edit pack' : 'Make a pack', className: 'wide', body: h`<form id="kf"><label class="field"><span>Name</span><input name="title" required maxlength="60" value="${k?.title}" placeholder="Words for Friday's class" autocomplete="off"></label><label class="field"><span>Phrases, one a line: English | ${L().name}</span><textarea name="text" rows="10" required spellcheck="false" placeholder="Where is my bag? | ${{ es: '¿Dónde está mi bolsa?', fr: 'Où est mon sac ?', de: 'Wo ist meine Tasche?', it: 'Dov’è la mia borsa?' }[S().lang]}">${k ? toLines(k) : ''}</textarea></label><p class="muted" id="kn" aria-live="polite">You can paste two columns from a spreadsheet.</p></form>`, foot: h`<button class="btn" type="button" data-close>Cancel</button><button class="btn primary" form="kf">${k ? 'Save' : 'Make pack'}</button>` });
  const f = $('form', sh.el); f.title.focus();
  const count = () => { const { good, bad } = readLines(f.text.value); $('#kn', sh.el).textContent = bad.length ? `${plural(good.length, 'phrase')}. ${bad.length === 1 ? 'Line' : 'Lines'} ${bad.slice(0, 5).join(', ')}${bad.length > 5 ? ' and more' : ''} can't be read: put one | between the English and the ${L().name}.` : good.length ? plural(good.length, 'phrase') : 'You can paste two columns from a spreadsheet.'; return { good, bad }; };
  f.text.addEventListener('input', count);
  f.addEventListener('submit', (e) => {
    e.preventDefault(); const { good, bad } = count(); if (bad.length || !good.length) { f.text.focus(); return; } const title = f.title.value.trim() || 'My pack'; const made = k ? { ...withPhrases(k, good), title } : makePack(S().lang, title, good);
    store.update((s) => { if (k) s.packs[s.packs.findIndex((x) => x.id === k.id)] = made; else s.packs.push(made); }, 'Pack'); sh.close(); go(`pack/${made.id}`);
  });
}
async function packAction(what, id) {
  const k = S().packs.find((x) => x.id === id); const add = (made) => { store.update((s) => { s.lang = made.lang; s.packs.push(made); }, 'Pack'); go(`pack/${made.id}`); };
  if (what === 'new') packSheet();
  if (what === 'edit') packSheet(k);
  if (what === 'starter') add(makePack(STARTER.lang, STARTER.title, readLines(STARTER.text).good));
  if (what === 'save') download(`${k.title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase() || 'pack'}.json`, packFile(k));
  if (what === 'delete') { store.update((s) => { s.packs = s.packs.filter((x) => x.id !== id); }, 'Delete pack'); go(base()); toast('Pack deleted', { action: 'Undo', onAction: () => { store.undo(); route(); } }); }
  if (what === 'open') { const [f] = await pickFiles('.json,.csv,.tsv,.txt'); if (!f) return; try { const made = openPack(await f.text(), S().lang, f.name.replace(/\.\w+$/, '')); add(made); toast(`${plural(made.phrases.length, 'phrase')} added`); } catch { toast('No phrases found in that file. Use one line each: English | translation.'); } }
}

/* ---------- Phrasebook and settings ---------- */
const bookRows = (l) => { const p = progress(S()).phrases; return h`<div class="book">${l.map((x) => { const k = p[x.id]?.level || 0; return h`<div><span class="grow"><b lang="${S().lang}">${x[S().lang]}</b><span>${x.en}</span></span><span class="lvl" role="img" aria-label="Level ${k} of 5">${[1, 2, 3, 4, 5].map((i) => h`<i class="${i <= k ? 'on' : ''}"></i>`)}</span>${hear(x[S().lang], 'plain')}</div>`; })}</div>`; };
let q = '';
function phrases() {
  chrome(h`<h1>Phrasebook</h1><input type="search" id="q" value="${q}" placeholder="Search in English or ${L().name}" aria-label="Search words and phrases"><div id="pl"></div>`, 'phrases');
  const draw = () => {
    const hit = (x) => bare(`${x.en} ${x[S().lang]}`).includes(bare(q)); const seen = progress(S()).phrases;
    // Words from the levels show up once you've met them, or when you search for them.
    const levels = spanish() ? UNITS.map((u) => ({ title: `${u.level.toUpperCase()}: ${u.title}`, phrases: u.words.filter((w) => q || seen[w.id]) })) : [];
    const units = [...COURSE, ...S().packs.filter((k) => k.lang === S().lang).map((k) => ({ title: k.title, phrases: k.phrases.map((x) => phrase(x.id)).filter(Boolean) })), ...levels].map((u) => [u, u.phrases.filter(hit)]).filter(([, l]) => l.length);
    render($('#pl'), units.length ? units.map(([u, l]) => h`<h2 class="sec">${u.title}</h2>${bookRows(l)}`) : h`<p class="lead" style="margin-top:20px;color:var(--on-room)">No phrase matches.</p>`);
  };
  draw();
  $('#q').addEventListener('input', (e) => { q = e.target.value; draw(); });
}
const accentNote = () => { const v = voiceTag(tag()); return !v || v === tag() ? 'Used for reading aloud and for listening to you. Mexican Spanish leaves out vosotros.' : `This device has no voice from ${tag() === 'es-MX' ? 'Mexico' : 'Spain'}, so you'll hear the nearest one it has (${v}).`; };
const claudeRow = () => h`<div class="setting" id="cl"><div><b>Claude for feedback</b><p>${claude.on ? `On, with your key ending ${claude.ending}. Look for “Ask Claude about it” after a writing or speaking task.` : 'Optional. Parley marks your work offline without it. With your own Anthropic API key, Claude can comment on what you write and say. The task and your answer are then sent to Anthropic, who keep them for up to 30 days, and it costs you a little each time. The key is stored only on this device and left out of backups.'}</p>${claude.on ? h`<select id="clm" aria-label="Model">${Object.entries(MODELS).map(([k, n]) => h`<option value="${k}" ${k === claude.model ? 'selected' : ''}>${n}</option>`)}</select>` : h`<input id="clk" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-..." aria-label="Anthropic API key">`}</div><button class="btn small" type="button" data-cl="${claude.on ? 'off' : 'on'}">${claude.on ? 'Remove key' : 'Save key'}</button></div>`;
function settingsSheet() {
  const s = S().settings;
  const sh = sheet({ title: 'Settings', body: h`<div class="settings">${tourRow}<div class="setting"><b>Theme</b>${segmented('theme', s.theme, [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}</div><div class="setting"><b>Answers a day</b>${segmented('goal', s.goal, [[10, '10'], [20, '20'], [40, '40'], [80, '80']])}</div>
    ${spanish() ? h`<div class="setting"><div><b>Accent</b><p id="an">${accentNote()}</p></div>${segmented('accent', s.accent, [['es-ES', 'Spain'], ['es-MX', 'Mexico']])}</div>` : ''}
    <label class="setting"><b>Speak slowly</b><input type="checkbox" name="slow" ${s.slow ? 'checked' : ''}></label>
    ${canSpeak(tag()) ? '' : h`<div class="setting"><div><b>No ${L().name} voice found</b><p>Nothing can be read aloud until one is installed. Look for text-to-speech in your device's language or accessibility settings.</p></div></div>`}
    ${canListen() ? h`<label class="setting"><div><b>Speaking questions in lessons</b><p>Uses your browser's speech recognition, which may send your voice to the browser's maker and needs a connection.</p></div><input type="checkbox" name="speak" ${s.speak ? 'checked' : ''}></label>` : ''}
    ${spanish() ? claudeRow() : ''}
    <div class="setting"><div><b>Backup</b><p>Progress lives only in this browser.</p></div><div class="row"><button class="btn small" data-x="b">Back up</button><button class="btn small" data-x="r">Restore</button></div></div></div>`, onClose: () => { if (!running() && !working() && !placing()) route(); } });
  sh.el.addEventListener('change', (e) => { if (e.target.id === 'clm') claude.save({ model: e.target.value }); else if (e.target.name) store.update((st) => { st.settings[e.target.name] = e.target.checked; }); });
  sh.el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-seg]'); const x = e.target.closest('[data-x]')?.dataset.x; const c = e.target.closest('[data-cl]');
    if (b) { const k = b.dataset.seg; store.update((st) => { st.settings[k] = k === 'goal' ? +b.dataset.value : b.dataset.value; }); $$(`[data-seg=${k}]`, sh.el).forEach((y) => y.setAttribute('aria-pressed', y === b)); applyTheme(S().settings.theme); if (k === 'accent') { $('#an', sh.el).textContent = accentNote(); say(tag() === 'es-MX' ? 'Así suena el español de México.' : 'Así suena el español de España.'); } }
    if (c) { if (c.dataset.cl === 'on') { const k = $('#clk', sh.el).value.trim(); if (!/^sk-ant-\S{10,}$/.test(k)) { toast('That doesn\'t look like an Anthropic API key'); return; } claude.save({ key: k }); toast('Key saved on this device'); } else { claude.forget(); toast('Key removed'); } const box = document.createElement('div'); render(box, claudeRow()); $('#cl', sh.el).replaceWith(box.firstElementChild); }
    if (x === 'b') download(`parley-backup-${todayKey()}.json`, JSON.stringify(S()));
    if (x === 'r') { const [f] = await pickFiles('.json,application/json'); if (!f) return; try { const d = JSON.parse(await f.text()); if (!d.prog || !d.days) throw new Error(); store.replace(d); sh.close(); toast('Backup restored', { action: 'Undo', onAction: () => { store.undo(); route(); } }); } catch { toast('That file isn\'t a Parley backup'); } }
  });
}

/* ---------- Events ---------- */
const parts = () => location.hash.replace(/^#\/?/, '').split('/');
/** The page a lesson was opened from. */
function above() { const [view, a = ''] = parts(); return { do: `unit/${a}`, pack: `pack/${a}`, learn: base(), talk: base(), myp: `myp/${a}`, drill: /^p\d$/.test(parts()[2]) ? `myp/${parts()[2]}` : 'tenses' }[view] ?? ''; }
app.addEventListener('click', async (e) => {
  // A link to the page you're on, such as "Ten more", starts it again.
  const a = e.target.closest('a[href^="#/"]'); if (a && a.hash === location.hash) { e.preventDefault(); scrollTo(0, 0); route(); return; }
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.char) { typeChar(t); return; }
  if (d.say) { if (chat && t.closest('.talk')) gloss(t); say(d.say); return; }
  if (await runClick(t, () => go(above())) || await studioClick(t) || levelsClick(t) || tensesClick(t) || mypClick(t)) return;
  if (d.lang) { store.update((s) => { s.lang = d.lang; }); go(''); }
  if (t.id === 'lang') menu(t, Object.entries(LANGS).map(([k, l]) => ({ label: `${l.own} (${l.name})`, icon: k === S().lang ? 'check' : null, run: () => { store.update((s) => { s.lang = k; }); go(''); } })));
  if (t.id === 'settings') settingsSheet();
  if (d.reply) reply(t);
  if ('again' in d) talk(chat.n);
  if (d.pack) packAction(d.pack, d.id);
  if ('quit' in d) go(above());
});
app.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-char]')) e.preventDefault(); });
app.addEventListener('submit', (e) => { e.preventDefault(); runSubmit(); });
app.addEventListener('input', studioInput);
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e)) return;
  if ('1234'.includes(e.key)) $$('.opts button:not(:disabled)').find((b) => b.firstElementChild?.textContent === e.key)?.click();
  if (e.key === 'Enter' && !e.target.closest?.('button, a')) { const b = $('[data-next]') || $('[data-check]'); if (b) { e.preventDefault(); b.click(); } }
  if (e.key === 'Backspace') runBackspace();
});
function route() {
  applyTheme(S().settings.theme); chat = null; stopRun(); stopTask(); stopPlacing(); hush(); document.body.style.overflow = '';
  if (!LANGS[S().lang]) { choose(); return; }
  const [view, a = '', b, c] = parts(); const [n, part] = a.split('-');
  const both = { phrases, pack: () => { if (b === undefined) { packPage(a); return; } const ids = lessonsIn(S().packs.find((k) => k.id === a && k.lang === S().lang) || { phrases: [] })[+b]; if (ids) begin(`own:${a}:${b}`, ids, lesson(ids, opts())); else go(base()); },
    learn: () => { if (!COURSE[n] || !['a', 'b'].includes(part)) { go(base()); return; } const ids = partIds(n, part); begin(a, ids, lesson(ids, opts())); }, talk: () => { if (COURSE[n]) talk(+n); else go(base()); },
    review: () => { const ids = due(S()).slice(0, 15); if (ids.length) begin('review', ids, reviewTasks(ids, opts())); else go(''); }, mistakes: () => { const ids = mistakes(S()).slice(0, 8); if (ids.length) begin('mistakes', ids, mistakeTasks(ids, opts())); else go(''); } };
  const only = { scenes, unit: () => unitPage(a), do: () => activity(a, b), place, test: () => (b ? testPart(a, b) : testPage(a)), tenses: () => (a ? guidePage(a) : tensesPage()), drill: () => drill(a, b || ''), myp: () => (b ? mypTask(a, b, c) : mypPage(a || undefined)) };
  const page = both[view] || (spanish() && only[view]); if (page) page(); else if (view && !(view === 'scenes')) go(''); else if (spanish()) courseHome(); else scenes();
}
onRoute(route);
addEventListener('popstate', () => { scrollTo(0, 0); route(); });
addEventListener('store:save-error', () => toast('This browser is out of space, so progress isn\'t being saved.'));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(S().settings.theme));
// Voices can arrive late. Draw the page again if it's one that only shows them.
globalThis.speechSynthesis?.addEventListener?.('voiceschanged', () => { if (!running() && !working() && !placing() && !chat && !$('dialog') && S().lang) { const y = scrollY; const typing = document.activeElement?.id === 'q'; if (typing) return; route(); scrollTo(0, y); } });
route();
setupTour(TOUR);
registerServiceWorker();
