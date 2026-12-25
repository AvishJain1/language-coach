import test from 'node:test';
import assert from 'node:assert/strict';
import { align, bestOf, dictation, checkTalk, checkWriting, split } from '../js/marking.js';

const states = (r) => r.words.map((w) => w.state[0]).join('');

test('speech is lined up word by word', () => {
  const r = align('Me llamo Ana y soy de Perú', 'me llamo Ana soy de Chile'); assert.equal(states(r), 'rrrmrrw'); assert.equal(r.words[6].said, 'Chile'); assert.ok(r.score > 0.6 && r.score < 0.8);
  assert.equal(align('Hola', 'Hola').score, 1); assert.equal(align('Hola', '').score, 0); assert.deepEqual(align('Voy a casa', 'pues voy a casa').extra, ['pues']);
});
test('small accent differences and sounds that Spanish doesn\'t tell apart are fine', () => {
  for (const [a, b] of [['¿Cómo estás?', 'como estas'], ['Vivo aquí', 'bibo aki'], ['Cinco zapatos', 'sinco sapatos'], ['La lluvia', 'la yuvia'], ['Hola, hijo', 'ola ijo'], ['Tengo quince años', 'tengo 15 años']]) assert.equal(align(a, b, { byEar: true }).score, 1, a);
  assert.equal(states(align('Muchacho', 'mucacho', { byEar: true })), 'n');
});
test('the kindest of the browser\'s guesses counts', () => { const r = bestOf('Tengo catorce años', ['tengo cator ceaños', 'tengo catorce años', 'tango']); assert.equal(r.heard, 'tengo catorce años'); assert.equal(r.score, 1); });
test('dictation points out missing accents without failing the word', () => {
  const r = dictation('¿Cuántos años tienes?', 'cuantos años tienes'); assert.equal(states(r), 'rrr'); assert.equal(r.slips, 1); assert.ok(r.score > 0.9 && r.score < 1); assert.ok(r.words[0].accent); assert.equal(dictation('Soy de Chile.', 'soy de chile').slips, 0);
});
test('a free answer is judged on length and on touching each point', () => {
  const task = { min: 8, keys: ['me llamo/soy', 'años', 'viv*'] }; const good = checkTalk('Me llamo Ana, tengo trece años y vivimos en Lima', task); assert.equal(good.score, 1); const half = checkTalk('Me llamo Ana', task); assert.ok(half.score < 0.6); assert.deepEqual(half.points.map((p) => p.met), [true, false, false]); assert.equal(checkTalk('', task).score, 0);
});
test('writing: words, tenses, vocabulary and layout each get their own answer', () => {
  const task = { min: 20, max: 60, tenses: ['pret', 'imp'], vocab: ['playa', 'primo/prima', 'comer/comimos'], type: 'email' };
  const text = 'Hola, Marta:\nAyer fui a la playa con mi prima. Hacía mucho sol y comimos fruta. Luego jugamos al fútbol y volvimos a casa.\nUn abrazo,\nEva'; const r = checkWriting(text, task); assert.equal(r.score, 1, JSON.stringify(r.checks.filter((c) => !c.ok)));
  const bad = checkWriting('Voy a la playa.', task); assert.ok(bad.score < 0.41); assert.ok(bad.checks.find((c) => c.kind === 'length').note.includes('16 to go')); assert.match(bad.checks.filter((c) => c.kind === 'tense')[0].note, /preterite/); assert.ok(bad.checks.filter((c) => c.kind === 'form').every((c) => !c.ok));
  assert.ok(checkWriting(Array(30).fill('playa').join(' '), task).checks.some((c) => c.kind === 'range')); assert.equal(split('¡Hola! - 12 años').length, 3);
});
test('a task can ask for several commands, and says how many are still to go', () => {
  const task = { min: 5, max: 60, tenses: ['cmd*3'], vocab: [], type: 'message' }; const of = (t) => checkWriting(t, task).checks.find((c) => c.kind === 'tense');
  assert.equal(of('Sal del metro. Gira a la derecha. Cruza la calle.').ok, true); const one = of('Sal del metro y yo te espero en casa.'); assert.equal(one.ok, false); assert.equal(one.label, 'At least three different commands'); assert.match(one.note, /^Found: sal\. Add more, up to three different commands/); assert.ok(one.part > 0.3 && one.part < 0.4);
});
test('the count reads well: one word, and never "8 of 3"', () => {
  const task = { min: 1, max: 60, tenses: [], vocab: ['calle', 'puente', 'plaza'], need: 2, type: 'message' }; assert.equal(checkWriting('Calle', task).checks[0].label, '1 word'); assert.equal(checkWriting('La calle, el puente y la plaza', task).checks[1].label, '3 words from the unit'); assert.equal(checkWriting('La calle', task).checks[1].label, '1 of 2 words from the unit');
});
