// Checks the Spanish course itself: every unit is complete, and every model answer passes its own task.
import test from 'node:test';
import assert from 'node:assert/strict';
import { UNITS, LEVELS } from '../js/ladder.js';
import { PLACE, TESTS } from '../js/es-tests.js';
import { PHASES, CRITERIA } from '../js/es-myp.js';
import { SCENES } from '../js/scenes.js';
import { parse } from '../js/format.js';
import { checkTalk, checkWriting, split } from '../js/marking.js';
import { TENSES, VERBS } from '../js/verbs.js';

const everything = [...UNITS, ...TESTS, ...PHASES];

test('six levels, each with units that have goals for all four skills', () => {
  assert.deepEqual([...new Set(UNITS.map((u) => u.level))], LEVELS); assert.equal(new Set(UNITS.map((u) => u.id)).size, 22);
  for (const u of UNITS) { assert.deepEqual(u.can.map((c) => c.skill).sort(), ['listen', 'read', 'speak', 'write'], u.id); assert.equal(u.words.length, 10, u.id); assert.equal(u.grammar.items.length, 6, u.id); assert.equal(u.speak.say.length, 3, u.id); assert.equal(u.listen.dictate.length, 2, u.id); assert.ok(u.listen.qs.length >= 3 && u.read.qs.length >= 3, u.id); }
});
test('no word is taught twice', () => { const all = UNITS.flatMap((u) => u.words.map((w) => w.es)); assert.deepEqual(all.filter((w, i) => all.indexOf(w) !== i), []); });
test('reading texts get longer up to B2, and stay long after that', () => { const size = LEVELS.map((l) => { const us = UNITS.filter((u) => u.level === l); return us.reduce((n, u) => n + split(u.read.text.join(' ')).length, 0) / us.length; }); size.forEach((n, i) => { if (i) assert.ok(n > size[Math.min(3, i - 1)], `${LEVELS[i]} ${n}`); }); });
test('every model answer passes its own task in full', () => {
  for (const u of everything) { const w = checkWriting(u.write.model, u.write); assert.equal(w.score, 1, `${u.id} writing: ${JSON.stringify(w.checks.filter((c) => !c.ok))}`); const t = checkTalk(u.speak.open.model, u.speak.open); assert.equal(t.score, 1, `${u.id} speaking: ${JSON.stringify(t)}`); for (const o of [...u.listen.open, ...u.read.open]) assert.ok(split(o.model).length >= o.min, `${u.id}: ${o.q}`); }
});
test('questions have different answers, a reason, and nothing left blank', () => {
  for (const u of [...everything, ...PLACE]) for (const q of [...u.grammars.flatMap((g) => g.items), ...(u.listen?.qs || []), ...(u.read?.qs || [])]) { assert.ok(q.opts.length >= 3 && q.opts.every(Boolean) && q.why.length > 4, `${u.id}: ${q.q}`); assert.equal(new Set(q.opts.map((o) => o.toLowerCase())).size, q.opts.length, q.q); }
  for (const u of [...UNITS, ...PHASES, ...PLACE]) for (const g of u.grammars) for (const i of g.items) assert.equal(i.q.split('___').length, 2, `${u.id}: ${i.q}`);
});
test('Spanish punctuation opens and closes', () => {
  for (const u of everything) for (const t of [...u.listen.lines.map((l) => l.text), ...u.read.text, ...u.speak.say, u.speak.open.ask, u.speak.open.model, u.write.model, ...(u.words || []).map((w) => w.ex)]) { assert.equal((t.match(/¿/g) || []).length, (t.match(/\?/g) || []).length, t); assert.equal((t.match(/¡/g) || []).length, (t.match(/!/g) || []).length, t); assert.equal((t.match(/«/g) || []).length, (t.match(/»/g) || []).length, t); }
});
test('placement: four questions a level, four answers each', () => { assert.deepEqual(PLACE.map((p) => p.id), LEVELS); for (const p of PLACE) { const qs = [...p.grammar.items, ...p.read.qs, ...p.listen.qs]; assert.equal(qs.length, 4, p.id); assert.ok(qs.every((q) => q.opts.length === 4), p.id); } });
test('two versions of each level test, with all four skills', () => { for (const l of LEVELS) for (const v of 'ab') { const t = TESTS.find((x) => x.id === `t-${l}-${v}`); assert.ok(t, l + v); assert.equal(t.level, l); assert.equal(t.listen.qs.length, 4); assert.equal(t.read.qs.length, 4); assert.equal(t.speak.say.length, 2); } });
test('the MYP track: six phases, two grammar topics, four criteria, a picture and a rubric', () => {
  assert.deepEqual(PHASES.map((p) => p.id), ['p1', 'p2', 'p3', 'p4', 'p5', 'p6']);
  for (const p of PHASES) { assert.equal(p.grammars.length, 2); assert.ok(p.grammars.every((g) => g.items.length === 5)); assert.ok(p.drill.length >= 2 && p.drill.every((t) => TENSES[t]), p.id); assert.ok(SCENES[p.speak.picture]?.svg.startsWith('<svg'), p.speak.picture); assert.ok(SCENES[p.speak.picture].alt.length > 40); for (const k of ['listen', 'read']) { assert.equal(p[k].qs.length, 5); assert.ok(p[k].qs.some((q) => q.kind === 'how')); assert.equal(p[k].open.length, 1); } }
  assert.deepEqual(Object.values(CRITERIA).map((c) => c.letter), ['A', 'B', 'C', 'D']); assert.ok(Object.values(CRITERIA).every((c) => c.bands.length === 4));
});
test('a broken course file says which line is wrong', () => {
  assert.throws(() => parse('# a1-1 | Title'), /Line 1/); assert.throws(() => parse('# x | y | z\n== words\nel pan = bread'), /Line 3/); assert.throws(() => parse('# x | y | z\n== grammar | g\n? a ___ | b / b | c'), /Line 3/); assert.throws(() => parse('# x | y | z\n== picture'), /not a section/);
  assert.ok(Object.keys(VERBS).length > 100);
});
test('quotation marks are curly and come in pairs', () => { const all = JSON.stringify([UNITS, TESTS, PLACE, PHASES], (k, v) => (typeof v === 'string' ? v.replace(/"/g, 'STRAIGHT') : v)); assert.ok(!all.includes('STRAIGHT')); assert.equal((all.match(/“/g) || []).length, (all.match(/”/g) || []).length); });
