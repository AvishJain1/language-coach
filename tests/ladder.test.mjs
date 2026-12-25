import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, UNITS, ACTS, SKILLS, PASS, CAPS, unitsAt, start, isOpen, placeStep, placeResult, scoreAct, actPoints, tally, nextAct, skillMap, behind, testFor, partsLeft, scoreTest, band, rank, scoreMyp } from '../js/ladder.js';
import { emptyState, migrate, record, due, mistakes, reviewTasks, mistakeTasks, wordTasks, cloze, markWord, options, tiles, level, progress } from '../js/coach.js';
import { phrase } from '../js/course.js';
import '../js/cards.js';

const state = (o = {}) => migrate({ ...emptyState(), lang: 'es', ...o });
const begun = (l = 'a1', placed) => { const s = state(); start(s, l, placed, '2027-01-01'); return s; };
const finish = (s, l, score = 1) => { for (const u of unitsAt(l)) for (const a of Object.keys(ACTS)) scoreAct(s, u.id, a, score); };
const pass = (s, l, score = 0.9) => { let r; for (const k of Object.keys(SKILLS)) r = scoreTest(s, l, k, score, '2027-01-02'); return r; };

test('placement climbs until the second mistake in a level', () => {
  const T = true; const F = false; assert.deepEqual(placeStep({}), { done: false, level: 'a1', n: 0 }); assert.deepEqual(placeStep({ a1: [T, T] }), { done: false, level: 'a1', n: 2 }); assert.deepEqual(placeStep({ a1: [F, F] }), { done: true, level: 'a1' });
  assert.deepEqual(placeStep({ a1: [T, T, F, T] }), { done: false, level: 'a2', n: 0 }); assert.equal(placeStep({ a1: [T, T, T, T], a2: [T, F, T, T], b1: [F, T, F] }).level, 'b1'); assert.equal(placeStep(Object.fromEntries(LEVELS.map((l) => [l, [T, T, T, T]]))).top, true);
});
test('placement weighs the test against what you say you can do', () => {
  assert.equal(placeResult('b1', { speak: 'a2', write: 'a2' }).level, 'b1'); assert.equal(placeResult('b1', { speak: 'a1', write: 'b1' }).level, 'a2'); const r = placeResult('b2', { speak: null, write: 'a1' }); assert.deepEqual([r.level, r.speak, r.write, r.read], ['b1', 'a1', 'a2', 'b2']); assert.equal(placeResult('a1', { speak: 'c1', write: 'c1' }).level, 'a1'); assert.equal(placeResult('c2', { speak: 'c2', write: 'c2' }).level, 'c2');
});
test('levels stay shut until the one below is passed, and all four skills are needed', () => {
  const s = begun(); assert.deepEqual(LEVELS.map((l) => isOpen(s, l)), [true, false, false, false, false, false]);
  for (const k of ['listen', 'speak', 'read']) assert.equal(scoreTest(s, 'a1', k, 0.9).passed, false); assert.deepEqual(partsLeft(s, 'a1'), ['write']); assert.equal(scoreTest(s, 'a1', 'write', PASS - 0.01).opened, null); assert.equal(isOpen(s, 'a2'), false);
  const r = scoreTest(s, 'a1', 'write', PASS, '2027-01-02'); assert.equal(r.opened, 'a2'); assert.ok(r.first && r.pts === 100); assert.ok(isOpen(s, 'a2') && !isOpen(s, 'b1')); assert.equal(s.cefr.view, 'a2'); assert.equal(scoreTest(s, 'a1', 'write', 1).pts, 0, 'passing again earns nothing more');
});
test('only the failed parts come back, with different questions', () => {
  const s = begun(); assert.equal(testFor(s, 'a1', 'read').id, 't-a1-a'); scoreTest(s, 'a1', 'read', 0.25); assert.equal(testFor(s, 'a1', 'read').id, 't-a1-b'); assert.equal(testFor(s, 'a1', 'listen').id, 't-a1-a'); scoreTest(s, 'a1', 'read', 0.75); assert.deepEqual(partsLeft(s, 'a1'), ['listen', 'speak', 'write']); scoreTest(s, 'a1', 'read', 0); assert.ok(!partsLeft(s, 'a1').includes('read'), 'a bad day doesn\'t undo a pass');
});
test('the last test opens nothing but still counts', () => { const s = begun('c2'); const r = pass(s, 'c2'); assert.deepEqual([r.passed, r.opened, r.pts], [true, null, 260]); assert.equal(band(s), 6); });
test('starting higher opens what\'s below, and a later placement never shuts anything', () => { const s = begun('b1'); assert.ok(isOpen(s, 'a1') && isOpen(s, 'b1') && !isOpen(s, 'b2')); start(s, 'a2', { level: 'a2' }); assert.equal(s.cefr.level, 'b1'); assert.equal(s.cefr.view, 'a2'); });
test('activities keep the best score, and doing better earns the difference', () => {
  const s = begun(); assert.deepEqual(scoreAct(s, 'a1-1', 'read', 0.5), { was: null, best: 0.5, done: false, pts: 10 }); assert.deepEqual(scoreAct(s, 'a1-1', 'read', 1), { was: 0.5, best: 1, done: true, pts: 15 }); assert.equal(scoreAct(s, 'a1-1', 'read', 0.2).pts, 5); assert.equal(s.cefr.best['a1-1'].read, 1); assert.equal(scoreAct(s, 'a1-1', 'words', 1).pts, 0, 'words earn their points answer by answer'); assert.equal(actPoints(5, 1), 52);
});
test('next activity, and when the test is ready', () => {
  const s = begun(); assert.deepEqual([nextAct(s, 'a1').unit.id, nextAct(s, 'a1').act], ['a1-1', 'words']); for (const a of Object.keys(ACTS)) scoreAct(s, 'a1-1', a, 0.8); assert.equal(nextAct(s, 'a1').unit.id, 'a1-2'); assert.deepEqual(tally(s, 'a1'), { done: 6, total: 24, ready: false, left: 12 }); finish(s, 'a1'); assert.equal(nextAct(s, 'a1'), null); assert.ok(tally(s, 'a1').ready);
});
test('the skill map: practice, tests and placement, and which skill is behind', () => {
  const s = begun(); assert.equal(behind(s), null); for (const u of unitsAt('a1')) { scoreAct(s, u.id, 'listen', 0.8); scoreAct(s, u.id, 'read', 1); scoreAct(s, u.id, 'write', 0.7); } scoreAct(s, 'a1-1', 'speak', 0.8); const map = Object.fromEntries(skillMap(s).map((r) => [r.skill, r])); assert.equal(map.read.cells[0].fill, 1); assert.equal(map.speak.cells[0].fill, 0.2); assert.equal(map.speak.cells[0].how, 'practised'); assert.deepEqual([behind(s).skill, behind(s).unit.id], ['speak', 'a1-2']);
  scoreTest(s, 'a1', 'speak', 0.7); assert.equal(skillMap(s)[1].cells[0].how, 'tested'); assert.equal(behind(s), null);
  const p = begun('b1', placeResult('b2', { speak: 'a1', write: 'b1' })); const m = skillMap(p); assert.deepEqual(m.find((r) => r.skill === 'read').cells.map((c) => c.how), ['placed', 'placed', 'placed', 'none', 'none', 'none']); assert.equal(m.find((r) => r.skill === 'speak').reach, 1); assert.equal(behind(p).skill, 'speak'); assert.equal(behind(p).unit.level, 'a2', 'start where that skill stopped');
});
test('levels in the game wait for the level test, and the points are kept', () => {
  const s = begun(); const need = (n) => { let x = 0; while (level(x).n < n) x += 10; return x; }; s.xp = need(5); assert.deepEqual([rank(s).n, rank(s).held], [5, false]); s.xp = need(9); assert.deepEqual([rank(s).n, rank(s).held, rank(s).real, rank(s).test], [5, true, 9, 'a1']); pass(s, 'a1'); assert.deepEqual([rank(s).n, rank(s).held], [9, false]);
  s.xp = need(14); assert.equal(rank(s).n, CAPS[1]); s.lang = 'fr'; assert.equal(rank(s).n, 14, 'other languages have no level tests');
});
test('nobody loses a level they already had, and nothing changes until the course starts', () => {
  const s = state({ xp: 20000 }); const had = level(20000).n; assert.equal(rank(s).n, had); start(s, 'a1'); assert.equal(rank(s).n, had); s.xp += 5000; assert.equal(rank(s).n, had); assert.ok(rank(s).held);
});
test('choosing a level yourself opens it, but only a test or placement counts as proof', () => { const s = begun('b2'); assert.equal(band(s), 0); const p = begun('b2', { level: 'b1' }); assert.equal(band(p), 2); pass(p, 'b2'); assert.equal(band(p), 4); });
test('old saves gain the new parts and keep everything else', () => { const old = { v: 1, lang: 'fr', prog: { fr: { phrases: { '0-1': { level: 2, due: '2027-01-01', seen: 3, wrong: 0, on: '' } }, done: {} } }, days: { '2026-12-01': 9 }, xp: 640, xpDays: {}, packs: [], settings: { theme: 'dark' } }; const s = migrate({ ...emptyState(), ...old }); assert.equal(s.cefr.level, null); assert.equal(s.xp, 640); assert.equal(s.settings.theme, 'dark'); assert.equal(s.settings.accent, 'es-ES'); assert.equal(s.prog.fr.phrases['0-1'].level, 2); });

test('course words, grammar and tense mistakes all come round again', () => {
  const s = state(); for (const id of ['a1-1:w0', 'a1-1:g2', 'conj:hacer:pret:2', 'ctx:imp:0', '0-3']) record(s, id, false, '2027-01-01'); assert.equal(due(s, '2027-01-01').length, 0); assert.equal(due(s, '2027-01-02').length, 5); assert.equal(mistakes(s).length, 5);
  const o = { lang: 'es', voice: false, speak: false }; const kinds = Object.fromEntries(reviewTasks(due(s, '2027-01-02'), o).map((t) => [t.id, t.kind])); assert.equal(kinds['a1-1:g2'], 'pick'); assert.equal(kinds['conj:hacer:pret:2'], 'gap'); assert.equal(kinds['ctx:imp:0'], 'pick'); assert.equal(mistakeTasks(mistakes(s), o).filter((t) => t.id === 'a1-1:g2').length, 1); assert.equal(mistakeTasks(mistakes(s), o).filter((t) => t.id === 'a1-1:w0').length, 2);
  record(s, 'a1-1:g2', true, '2027-01-02'); assert.equal(progress(s).phrases['a1-1:g2'].due, '2027-01-03'); record(s, 'gone:1', false); assert.ok(!due(s, '2030-01-01').includes('gone:1'), 'a card that no longer exists is left out');
});
test('a words lesson meets five, asks for five, and never shows a harder level\'s words', () => {
  const ids = UNITS[0].words.map((w) => w.id); const t = wordTasks(ids, { fresh: (id) => id !== ids[0] }); assert.equal(t.length, 9 + 10 + 10); assert.ok(t.slice(0, 4).every((x) => x.kind === 'meet')); for (const id of ids) assert.equal(t.filter((x) => x.id === id && x.kind === 'type').length, 1); assert.ok(wordTasks(ids, { voice: true, speak: true }).some((x) => x.kind === 'speak'));
  for (const id of ids) { assert.ok(options(phrase(id), 'es').every((x) => x.unit === 'a1-1')); assert.ok(tiles(phrase(id), 'es').length < 8); } assert.ok(options(phrase('0-1'), 'es').every((x) => !x.level));
});
test('words: the article is forgiven when it\'s missing, not when it\'s wrong', () => { const w = phrase('a1-1:w3'); assert.equal(markWord('la ciudad', w, 'es'), 'exact'); assert.equal(markWord('ciudad', w, 'es'), 'article'); assert.equal(markWord('el ciudad', w, 'es'), 'wrong'); assert.equal(markWord('hablar', phrase('a1-1:w9'), 'es'), 'exact'); assert.equal(cloze(w), 'Vivo en una ___ pequeña.'); assert.equal(cloze(phrase('a1-1:w9')), ''); });
test('MYP scores are kept apart from the levels', () => { const s = begun(); assert.deepEqual(scoreMyp(s, 'p3', 'read', 0.8), { was: null, best: 0.8, done: true, pts: 24 }); assert.deepEqual(s.cefr.best, {}); });
