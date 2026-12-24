import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSE, PHRASES, LANGS } from '../js/course.js';
import { emptyState, words, plain, mark, heard, record, due, progress, options, tiles, lesson, reviewTasks, partIds, nextUp, distance } from '../js/coach.js';

const codes = Object.keys(LANGS);
const state = (lang = 'es') => ({ ...emptyState(), lang });

test('every unit is complete in every language', () => {
  assert.equal(COURSE.length, 8);
  for (const u of COURSE) {
    assert.equal(u.phrases.length, 10, u.title);
    for (const p of u.phrases) for (const c of ['en', ...codes]) assert.ok(p[c], `${p.id} ${c}`);
    for (const c of codes) assert.ok(u.tips[c]);
    assert.ok(u.talk.every((l) => u.phrases[l.i]) && u.talk.some((l) => l.who === 'them') && u.talk.some((l) => l.who === 'me'));
  }
});
test('no language has two phrases with the same text', () => {
  for (const c of ['en', ...codes]) assert.equal(new Set(PHRASES.map((p) => plain(p[c]))).size, PHRASES.length, c);
});
test('end punctuation matches the English in every language', () => {
  for (const p of PHRASES) for (const c of codes) assert.equal(p[c].at(-1) === '?', p.en.at(-1) === '?', `${p.id} ${c}: ${p[c]}`);
  for (const p of PHRASES) { assert.equal(p.es.includes('¿'), p.es.includes('?'), p.es); assert.equal(p.es.includes('¡'), p.es.includes('!'), p.es); }
});
test('marking: exact, accents, typos, wrong', () => {
  assert.equal(mark('como te llamas', '¿Cómo te llamas?'), 'accents');
  assert.equal(mark('Cómo te llamas', '¿Cómo te llamas?'), 'exact');
  assert.equal(mark("Je m’appelle Alex", "Je m'appelle Alex."), 'exact');
  assert.equal(mark('je mappelle alex', "Je m'appelle Alex."), 'wrong');
  assert.equal(mark('ich heisse alex', 'Ich heiße Alex.'), 'accents');
  assert.equal(mark('mucho gusta', 'Mucho gusto.'), 'typo');
  assert.equal(mark('sin', 'Un po'), 'wrong');
  assert.equal(mark('  ', 'Altro?'), 'wrong');
  assert.equal(distance('kitten', 'sitting'), 3);
});
test('speech needs most of the words', () => {
  assert.equal(heard('buenos dias', 'Buenos días.'), 1);
  assert.equal(heard('un cafe por fabor', 'Un café, por favor.'), 1);
  assert.ok(heard('gracias', 'Un café, por favor.') < 0.5);
});
test('French marks stay with their word', () => {
  assert.deepEqual(words('Et toi ?'), ['Et', 'toi\u00a0?']);
});
test('choices are four different texts with the answer among them', () => {
  for (const p of PHRASES) { const o = options(p, 'es'); assert.equal(new Set(o.map((x) => x.es)).size, 4); assert.ok(o.includes(p)); }
});
test('tiles can always build the answer, and spares never duplicate its words', () => {
  for (const c of codes) for (const p of PHRASES) {
    const t = tiles(p, c); const own = words(p[c]);
    for (const w of own) assert.ok(t.includes(w));
    const spare = [...t]; own.forEach((w) => spare.splice(spare.indexOf(w), 1));
    assert.ok(spare.every((w) => !own.map(plain).includes(plain(w))));
  }
});
test('a lesson meets, tests and finally asks for every phrase', () => {
  for (const c of codes) for (const part of ['a', 'b']) {
    const ids = partIds(1, part); const l = lesson(ids, { lang: c });
    for (const id of ids) { const kinds = l.filter((t) => t.id === id).map((t) => t.kind); assert.equal(kinds[0], 'meet'); assert.equal(kinds.at(-1), 'type'); assert.equal(kinds.length, 4); }
    assert.ok(!l.some((t) => t.kind === 'listen'), 'no listening without a voice');
  }
  assert.ok(!lesson(partIds(0, 'a'), { lang: 'es', fresh: () => false }).some((t) => t.kind === 'meet'));
});
test('reviews spread out with success and come back after a miss', () => {
  const s = state();
  record(s, '0-0', true, '2026-05-01'); record(s, '0-0', true, '2026-05-01');
  assert.deepEqual([progress(s).phrases['0-0'].level, progress(s).phrases['0-0'].due], [1, '2026-05-02']);
  assert.deepEqual(due(s, '2026-05-01'), []);
  assert.deepEqual(due(s, '2026-05-02'), ['0-0']);
  record(s, '0-0', true, '2026-05-02'); assert.equal(progress(s).phrases['0-0'].due, '2026-05-05');
  record(s, '0-0', false, '2026-05-05'); assert.deepEqual([progress(s).phrases['0-0'].level, progress(s).phrases['0-0'].due], [0, '2026-05-06']);
  assert.equal(s.days['2026-05-01'], 2);
  assert.equal(reviewTasks(['0-0', '0-1'], { lang: 'es' }).length, 2);
});
test('progress is kept per language, and the next step moves on', () => {
  const s = state();
  assert.equal(nextUp(s), '0-a');
  progress(s).done = { '0-a': 'x', '0-b': 'x', '0-talk': 'x' };
  assert.equal(nextUp(s), '1-a');
  s.lang = 'fr'; assert.equal(nextUp(s), '0-a');
});
