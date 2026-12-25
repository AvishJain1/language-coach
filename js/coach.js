// Marking answers, building lessons and scheduling reviews. Pure logic, no DOM.
import { todayKey, addDays, streak } from './dates.js';
import { COURSE, known, phrase } from './course.js';

export const freshCefr = () => ({ level: null, view: null, placed: null, floor: 1, best: {}, tests: {}, drafts: {} });
export const emptyState = () => ({ v: 2, lang: null, prog: {}, days: {}, xp: null, xpDays: {}, packs: [], cefr: freshCefr(), myp: { phase: 'p1', best: {}, self: {}, rubric: {} }, tense: {}, settings: { theme: 'auto', goal: 20, slow: false, speak: false, accent: 'es-ES', drill: { mode: 'mix', set: '' } } });
export function migrate(s) {
  s.settings = { ...emptyState().settings, ...s.settings }; s.packs ||= []; s.xpDays ||= {}; s.v = 2;
  s.cefr = { ...freshCefr(), ...s.cefr }; s.myp = { ...emptyState().myp, ...s.myp }; s.tense ||= {};
  // Answers given before points existed still count.
  s.xp ??= Object.values(s.days).reduce((n, x) => n + x, 0) * 10; return s;
}

/* ---------- Points ---------- */
const WORTH = { choose: 5, read: 5, pick: 5, listen: 8, build: 10, gap: 12, type: 15, speak: 15, reply: 10 };
/** Harder questions earn more. A question that comes round again after a miss earns less. */
export const worth = (kind, again) => (again ? 3 : WORTH[kind] || 0);
export function earn(s, n, today = todayKey()) { s.xp = (s.xp || 0) + n; s.xpDays[today] = (s.xpDays[today] || 0) + n; return n; }
/** Level 2 takes 100 points, and each level after takes 50 more than the last. */
export function level(xp) { let n = 1; let from = 0; let size = 100; while (xp >= from + size) { from += size; size += 50; n += 1; } return { n, into: xp - from, size }; }
/** Progress for the current language, made on first use. */
export function progress(s) { return s.prog[s.lang] ||= { phrases: {}, done: {} }; }

/* ---------- Words and marking ---------- */
/** French puts a space before ? and !. Keep the mark with its word. */
export const words = (t) => t.replace(/ ([?!:;])/g, '\u00a0$1').split(' ');
export const plain = (t) => t.toLowerCase().replace(/[’`´]/g, "'").replace(/[¿¡?!.,;:"“”…]/g, ' ').replace(/[-\u00a0\s]+/g, ' ').trim();
export const bare = (t) => plain(t).replace(/ß/g, 'ss').normalize('NFD').replace(/\p{M}/gu, '').replace(/'/g, ' ').replace(/\s+/g, ' ');

export function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
/** 'exact', 'accents' (only accents or apostrophes differ), 'typo' (one slip in a longer answer) or 'wrong'. */
export function mark(typed, answer) {
  if (!plain(typed)) return 'wrong';
  if (plain(typed) === plain(answer)) return 'exact';
  const [a, b] = [bare(typed), bare(answer)];
  if (a === b) return 'accents';
  return b.length >= 7 && distance(a, b) <= (b.length >= 18 ? 2 : 1) && a.split(' ').length === b.split(' ').length ? 'typo' : 'wrong';
}
/** How much of a spoken phrase was heard, 0 to 1. */
export function heard(transcript, answer) {
  const said = bare(transcript).split(' ');
  const want = bare(answer).split(' ');
  return want.filter((w) => said.some((x) => x === w || (w.length > 3 && distance(x, w) <= 1))).length / want.length;
}

/* ---------- Reviews ---------- */
const GAPS = [0, 1, 3, 7, 16, 40]; // days until the next review, by level
export function record(s, id, right, today = todayKey()) {
  const p = progress(s).phrases[id] ||= { level: 0, due: today, seen: 0, wrong: 0, on: '' };
  p.seen += 1;
  s.days[today] = (s.days[today] || 0) + 1;
  p.miss = right ? Math.max(0, (p.miss || 0) - 1) : 2;
  if (!right) { p.wrong += 1; p.level = Math.max(0, p.level - 2); p.due = addDays(today, 1); p.on = today; return; }
  // A phrase climbs at most one level a day, however often it comes up.
  if (p.on !== today) { p.level = Math.min(5, p.level + 1); p.on = today; p.due = addDays(today, GAPS[p.level]); }
}
export function due(s, today = todayKey()) {
  return Object.entries(progress(s).phrases).filter(([id, p]) => p.due <= today && p.on !== today && phrase(id)).sort((a, b) => a[1].level - b[1].level || (a[1].due < b[1].due ? -1 : 1)).map(([id]) => id);
}
/** Phrases you got wrong and haven't yet got right twice since. */
export const mistakes = (s) => Object.entries(progress(s).phrases).filter(([id, p]) => p.miss > 0 && phrase(id)).sort((a, b) => b[1].wrong - a[1].wrong).map(([id]) => id);
export const daysInRow = (s, today) => streak(Object.keys(s.days), today);

/* ---------- Lessons ---------- */
export function shuffle(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** A phrase goes with phrases, and a word from a level with words from that level. */
const like = (x, p) => (x.level || '') === (p.level || '');
/** Wrong choices: from the same unit first, never with the same text as the answer. */
export function options(p, col, rnd = Math.random, n = 4, lang = col === 'en' ? Object.keys(p).find((k) => k.length === 2 && k !== 'en' && k !== 'id') : col) {
  const all = known(lang).filter((x) => like(x, p)); const other = col === 'en' ? lang : 'en';
  const pool = [...shuffle(all.filter((x) => x.unit === p.unit && x.id !== p.id), rnd), ...shuffle(all.filter((x) => x.unit !== p.unit), rnd)];
  const out = [p];
  for (const x of pool) { if (out.length === n) break; if (!out.some((o) => plain(o[col]) === plain(x[col]) || plain(o[other]) === plain(x[other]))) out.push(x); }
  return shuffle(out, rnd);
}
/** Tiles to build a phrase from, with a few that don't belong. */
export function tiles(p, lang, rnd = Math.random) {
  const own = words(p[lang]);
  const have = new Set(own.map(plain));
  const extra = shuffle(known(lang).filter((x) => x.id !== p.id && like(x, p)).flatMap((x) => words(x[lang])).filter((w) => !have.has(plain(w)) && plain(w).length > 1), rnd);
  const spare = [];
  for (const w of extra) { if (spare.length === (own.length > 4 ? 2 : 3)) break; if (!spare.some((x) => plain(x) === plain(w))) spare.push(w); }
  return shuffle([...own, ...spare], rnd);
}

/** Tasks for the words of a level, five at a time: meet them, recognise them, then write or say them. */
export function wordTasks(ids, { voice = false, speak = false, fresh = () => true, rnd = Math.random }) {
  const out = []; const kinds = voice ? ['choose', 'listen', 'read'] : ['choose', 'read'];
  for (let i = 0; i < ids.length; i += 5) { const five = ids.slice(i, i + 5); five.filter(fresh).forEach((id) => out.push({ kind: 'meet', id })); shuffle(five, rnd).forEach((id, k) => out.push({ kind: kinds[k % kinds.length], id })); shuffle(five, rnd).forEach((id, k) => out.push({ kind: speak && k % 3 === 2 ? 'speak' : 'type', id })); }
  return out;
}
/** A word's example with the word itself left out, when it's there to be left out. */
export function cloze(w) { if (!w.ex) return ''; const core = w.es.replace(/^(el|la|los|las) /, ''); const r = new RegExp(`(?<!\\p{L})${core.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'iu'); return r.test(w.ex) ? w.ex.replace(r, '___') : ''; }
/** Forgetting the article isn't the same as not knowing the word. The wrong article still is. */
export function markWord(typed, w, lang) { const m = mark(typed, w[lang]); return m === 'wrong' && w.level && /^(el|la|los|las) /.test(w[lang]) && ['exact', 'accents'].includes(mark(typed, w[lang].replace(/^\S+ /, ''))) ? 'article' : m; }

/** Tasks for one lesson: meet each phrase, then recognise it, build it and write it. */
export function lesson(ids, { lang, voice = false, speak = false, fresh = () => true, rnd = Math.random }) {
  const list = ids.map(phrase);
  const out = [];
  const easy = (p, k) => ({ kind: voice && k % 2 ? 'listen' : k % 2 ? 'read' : 'choose', id: p.id });
  list.forEach((p, k) => {
    if (fresh(p.id)) out.push({ kind: 'meet', id: p.id });
    out.push(easy(p, k));
    if (k) out.push({ kind: 'build', id: list[k - 1].id });
  });
  if (list.length) out.push({ kind: 'build', id: list.at(-1).id });
  shuffle(list, rnd).forEach((p, k) => out.push({ kind: speak && k % 2 ? 'speak' : 'type', id: p.id }));
  // Building a one-word phrase is no exercise, so ask for it in writing.
  return out.map((t) => (t.kind === 'build' && words(phrase(t.id)[lang]).length < 2 ? { ...t, kind: 'choose' } : t));
}
/** Grammar and tense cards ask their own question. Words and phrases take turns at being heard, written, built and said. */
const own = (id) => { const p = phrase(id); return p.kind ? { id, kind: p.kind } : null; };
export const reviewTasks = (ids, o) => ids.slice(0, 15).map((id, k) => own(id) || { id, kind: [o.voice ? 'listen' : 'read', 'type', words(phrase(id)[o.lang]).length > 1 ? 'build' : 'choose', o.speak ? 'speak' : 'type'][k % 4] });

/** Two looks at each mistake: recognise it, then write it. */
export const mistakeTasks = (ids, o) => { const list = ids.slice(0, 8); const again = list.filter((id) => !own(id)); return [...list.map((id, k) => own(id) || { id, kind: o.voice && k % 2 ? 'listen' : 'read' }), ...again.map((id, k) => ({ id, kind: o.speak && k % 2 ? 'speak' : 'type' }))]; };

export const partIds = (n, part) => COURSE[n].phrases.slice(part === 'a' ? 0 : 5, part === 'a' ? 5 : 10).map((p) => p.id);
/** The first thing not yet done, in order. */
export function nextUp(s) {
  const { done } = progress(s);
  for (const u of COURSE) for (const part of ['a', 'b', 'talk']) if (!done[`${u.n}-${part}`]) return `${u.n}-${part}`;
  return null;
}
