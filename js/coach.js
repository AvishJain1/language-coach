// Marking answers, building lessons and scheduling reviews. Pure logic, no DOM.
import { todayKey, addDays, streak } from './dates.js';
import { COURSE, PHRASES, phrase } from './course.js';

export const emptyState = () => ({ v: 1, lang: null, prog: {}, days: {}, settings: { theme: 'auto', goal: 20, slow: false, speak: false } });
export function migrate(s) { s.settings = { ...emptyState().settings, ...s.settings }; return s; }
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
  if (!right) { p.wrong += 1; p.level = Math.max(0, p.level - 2); p.due = addDays(today, 1); p.on = today; return; }
  // A phrase climbs at most one level a day, however often it comes up.
  if (p.on !== today) { p.level = Math.min(5, p.level + 1); p.on = today; p.due = addDays(today, GAPS[p.level]); }
}
export function due(s, today = todayKey()) {
  return Object.entries(progress(s).phrases).filter(([id, p]) => p.due <= today && p.on !== today && phrase(id)).sort((a, b) => a[1].level - b[1].level || (a[1].due < b[1].due ? -1 : 1)).map(([id]) => id);
}
export const daysInRow = (s, today) => streak(Object.keys(s.days), today);

/* ---------- Lessons ---------- */
export function shuffle(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** Wrong choices: from the same unit first, never with the same text as the answer. */
export function options(p, col, rnd = Math.random, n = 4) {
  const pool = [...shuffle(PHRASES.filter((x) => x.unit === p.unit && x.id !== p.id), rnd), ...shuffle(PHRASES.filter((x) => x.unit !== p.unit), rnd)];
  const out = [p];
  for (const x of pool) { if (out.length === n) break; if (!out.some((o) => o[col] === x[col])) out.push(x); }
  return shuffle(out, rnd);
}
/** Tiles to build a phrase from, with a few that don't belong. */
export function tiles(p, lang, rnd = Math.random) {
  const own = words(p[lang]);
  const have = new Set(own.map(plain));
  const extra = shuffle(PHRASES.filter((x) => x.id !== p.id).flatMap((x) => words(x[lang])).filter((w) => !have.has(plain(w)) && plain(w).length > 1), rnd);
  const spare = [];
  for (const w of extra) { if (spare.length === (own.length > 4 ? 2 : 3)) break; if (!spare.some((x) => plain(x) === plain(w))) spare.push(w); }
  return shuffle([...own, ...spare], rnd);
}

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
export const reviewTasks = (ids, o) => ids.slice(0, 15).map((id, k) => ({ id, kind: [o.voice ? 'listen' : 'read', 'type', words(phrase(id)[o.lang]).length > 1 ? 'build' : 'choose', o.speak ? 'speak' : 'type'][k % 4] }));

export const partIds = (n, part) => COURSE[n].phrases.slice(part === 'a' ? 0 : 5, part === 'a' ? 5 : 10).map((p) => p.id);
/** The first thing not yet done, in order. */
export function nextUp(s) {
  const { done } = progress(s);
  for (const u of COURSE) for (const part of ['a', 'b', 'talk']) if (!done[`${u.n}-${part}`]) return `${u.n}-${part}`;
  return null;
}
