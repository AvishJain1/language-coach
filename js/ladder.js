// The climb from A1 to C2: the units, what each skill has reached, the placement test, the level tests, and how points and levels tie in. Pure logic, no DOM.
import { A } from './es-a.js';
import { B } from './es-b.js';
import { C } from './es-c.js';
import { TESTS } from './es-tests.js';
import { level as fromPoints } from './coach.js';

export const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
export const ABOUT = {
  a1: ['First words', 'You can say who you are, ask simple questions, and follow slow, clear Spanish.'],
  a2: ['Everyday life', 'You can manage shops, plans and short chats, and say what you did yesterday.'],
  b1: ['On your own', 'You can travel, tell a story, and explain what you think in simple terms.'],
  b2: ['With ease', 'You can follow the news, argue a point, and talk with native speakers without strain.'],
  c1: ['In depth', 'You can use Spanish flexibly at work or university, and catch what\'s only hinted at.'],
  c2: ['Full range', 'You can follow almost anything, and choose your words for their exact shade.'],
};
export const SKILLS = { listen: 'Listening', speak: 'Speaking', read: 'Reading', write: 'Writing' };
export const ACTS = { words: 'Words', grammar: 'Grammar', ...SKILLS };
export const UNITS = [...A, ...B, ...C];
export const unit = (id) => UNITS.find((u) => u.id === id);
export const unitsAt = (level) => UNITS.filter((u) => u.level === level);
/** A score that counts as done, and how much of a level to finish before its test is suggested. */
export const PASS = 0.6; export const READY = 0.75;
const MULT = [1, 1.2, 1.5, 1.8, 2.2, 2.6];
const at = (level) => LEVELS.indexOf(level);
const two = (x) => Math.round(x * 100) / 100;

/* ---------- Starting, and finding your level ---------- */
/** Opens a level, and everything below it. Nothing that was open closes again. */
export function start(s, level, placed = null, today = '') {
  const c = s.cefr; if (!c.level) c.floor = fromPoints(s.xp || 0).n;
  c.level = LEVELS[Math.max(at(level), at(c.level))]; c.view = level; if (placed) c.placed = { ...placed, on: today };
}
export const isOpen = (s, level) => at(level) <= at(s.cefr.level);
/** Where a placement test has got to. Four questions a level: the second mistake settles it. */
export function placeStep(answers) {
  for (const l of LEVELS) { const a = answers[l] || []; if (a.filter((x) => !x).length > 1) return { done: true, level: l }; if (a.length < 4) return { done: false, level: l, n: a.length }; }
  return { done: true, level: 'c2', top: true };
}
/** Mixes the test with what you say you can do (can.speak and can.write: the hardest level you manage, or null). Suggests the lower, but never more than one level below the test. */
export function placeResult(test, can) {
  const next = (l) => LEVELS[Math.min(5, at(l) + 1)]; const speak = next(can.speak); const write = next(can.write); const low = Math.min(at(test), at(speak), at(write));
  return { level: LEVELS[Math.max(low, at(test) - 1)], listen: test, read: test, speak, write };
}

/* ---------- Scores ---------- */
/** Keeps the best score for an activity and says how many points it earns. Doing better earns the difference. */
export function scoreAct(s, id, act, score) {
  const b = s.cefr.best[id] ||= {}; const was = b[act] ?? null; b[act] = two(Math.max(was ?? 0, score));
  return { was, best: b[act], done: score >= PASS, pts: act in SKILLS ? actPoints(at(unit(id).level), score, was) : 0 };
}
export const actPoints = (rung, score, was = null) => Math.round(20 * MULT[rung] * Math.max(0, score - (was ?? 0))) + (was === null ? 0 : 5);
export const best = (s, id, act) => s.cefr.best[id]?.[act] ?? 0;
export function tally(s, level) {
  const all = unitsAt(level).flatMap((u) => Object.keys(ACTS).map((a) => best(s, u.id, a))); const done = all.filter((x) => x >= PASS).length; const need = Math.ceil(all.length * READY);
  return { done, total: all.length, ready: done >= need, left: Math.max(0, need - done) };
}
/** The first activity in a level that isn't done yet. */
export function nextAct(s, level) { for (const u of unitsAt(level)) for (const act of Object.keys(ACTS)) if (best(s, u.id, act) < PASS) return { unit: u, act }; return null; }

/* ---------- The map: four skills, six levels ---------- */
export function skillMap(s) {
  return Object.keys(SKILLS).map((skill) => {
    const cells = LEVELS.map((level, i) => {
      if (LEVELS.some((l, k) => k >= i && (s.cefr.tests[l]?.[skill] ?? 0) >= PASS)) return { level, how: 'tested', fill: 1 };
      if (at(s.cefr.placed?.[skill]) > i) return { level, how: 'placed', fill: 1 };
      const us = unitsAt(level); const fill = us.reduce((n, u) => n + best(s, u.id, skill), 0) / us.length; return { level, how: fill ? 'practised' : 'none', fill };
    });
    return { skill, cells, reach: cells.reduce((n, c) => n + c.fill, 0) };
  });
}
/** The skill that has fallen behind, and an activity that would help. Null while they're level. */
export function behind(s) {
  const map = skillMap(s); const top = Math.max(...map.map((r) => r.reach)); const low = map.reduce((a, b) => (b.reach < a.reach ? b : a)); if (top - low.reach < 0.34) return null;
  const level = s.cefr.level; const u = [...unitsAt(LEVELS[Math.min(at(level), Math.floor(low.reach))]), ...unitsAt(level)].find((x) => best(s, x.id, low.skill) < PASS);
  return { skill: low.skill, gap: two(top - low.reach), unit: u || null };
}

/* ---------- Level tests ---------- */
/** Two versions take turns, so a second try isn't the same questions. */
export const testFor = (s, level, part) => TESTS.find((t) => t.id === `t-${level}-${(s.cefr.tests[level]?.tries?.[part] || 0) % 2 ? 'b' : 'a'}`);
export const partsLeft = (s, level) => Object.keys(SKILLS).filter((k) => (s.cefr.tests[level]?.[k] ?? 0) < PASS);
/** Records one part. When all four are passed, the level is yours and the next one opens. */
export function scoreTest(s, level, part, score, today = '') {
  const t = s.cefr.tests[level] ||= { tries: {} }; t.tries[part] = (t.tries[part] || 0) + 1; t[part] = two(Math.max(t[part] || 0, score)); const left = partsLeft(s, level);
  if (left.length || t.passed) return { left, passed: !left.length, opened: null, pts: 0 };
  t.passed = today || true; const next = LEVELS[at(level) + 1]; const opened = next && !isOpen(s, next) ? next : null; if (opened) { s.cefr.level = opened; s.cefr.view = opened; }
  return { left, passed: true, first: true, opened, pts: Math.round(100 * MULT[at(level)]) };
}

/* ---------- Points and levels ---------- */
/** How far up you've shown you can work: by placement, or by passing the test below. 6 means everything is passed. */
export const band = (s) => LEVELS.reduce((n, l, i) => (s.cefr.tests[l]?.passed ? Math.max(n, i + 1) : n), Math.max(0, at(s.cefr.placed?.level)));
export const CAPS = [5, 10, 16, 23, 30, Infinity, Infinity];
/** Your level in Spanish can't run ahead of your Spanish: past a point it waits for the level test. The points still count, and it never goes below where it was when the course began. */
export function rank(s) {
  const real = fromPoints(s.xp || 0); if (s.lang !== 'es' || !s.cefr.level) return { ...real, held: false };
  const i = band(s); const cap = Math.max(CAPS[i], s.cefr.floor || 1); return real.n > cap ? { n: cap, into: 1, size: 1, held: true, real: real.n, test: LEVELS[i] } : { ...real, held: false };
}

/* ---------- MYP ---------- */
export function scoreMyp(s, phase, act, score) { const b = s.myp.best[phase] ||= {}; const was = b[act] ?? null; b[act] = two(Math.max(was ?? 0, score)); return { was, best: b[act], done: score >= PASS, pts: actPoints(Math.min(5, Number(phase[1]) - 1), score, was) }; }
