// Finding the tenses in a text: what counts as a verb, and what only looks like one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MORE, findTenses } from '../js/spotting.js';
import { VERBS, conjugate } from '../js/verbs.js';

const has = (text, ...tenses) => assert.deepEqual(Object.keys(findTenses(text)).sort(), tenses.sort(), text);
const found = (tense, text, ...words) => assert.deepEqual(findTenses(text)[tense] || [], words, text);

test('finds the tenses used in a text', () => {
  has('Ayer comí con mi abuela.', 'pret'); has('De pequeño jugaba en la calle.', 'imp'); has('Voy a llamar a mi madre.', 'near'); has('Voy a decírtelo.', 'near'); has('Ya han ido al parque.', 'perf'); has('Nunca había visto la nieve.', 'plup');
  has('Mañana iremos a la playa.', 'fut'); has('Me gustaría viajar.', 'cond'); has('Haz los deberes.', 'cmd'); has('Yo lo habría dicho antes.', 'cperf'); has('Si lo hubiera sabido.', 'psub'); has('Ojalá llueva.', 'sub'); has('Si fuera rico, viajaría.', 'isub', 'cond');
});
test('nouns, adjectives and names are not taken for verbs', () => {
  for (const t of ['La librería de mi tía.', 'Mis primos y los últimos días.', 'El café con energía.', 'Con María y José.', 'Un buen trabajo y una cena.', 'La próxima vez, por la policía.', 'La cocina, el baño y la calle.', 'Mucho gusto. Un fuerte abrazo.', 'Pan, vino y queso.', 'Las emociones y las mejores soluciones.', 'Cambio de planes.', 'La heladería y la frutería.', 'Agua fría y sopa caliente.']) assert.deepEqual(findTenses(t), {}, t);
  has('La veía todos los días.', 'imp'); has('Anoche salí fuera.', 'pret'); has('La era digital.');
});
test('the same words are verbs where they stand like one', () => {
  found('pres', 'Los jueves juego al fútbol.', 'juego'); found('pres', 'Mi padre cocina muy bien, pero en la cocina no hay mesa.', 'cocina', 'hay'); found('pres', 'Trabajo en una tienda.', 'trabajo'); found('pres', 'No como carne, como tú.', 'como'); found('pret', 'Luego vino un señor.', 'vino'); found('pres', 'Me molesta el ruido.', 'molesta');
});
test('commands: at the start, after a comma or “y”, with pronouns, and after “no”', () => {
  found('cmd', 'Sal del metro. Gira a la derecha y cruza la calle.', 'sal', 'gira', 'cruza'); found('cmd', 'Si vienes en tren, baja en Atocha.', 'baja'); found('cmd', 'Primero, sigue recto. Luego toma la segunda calle.', 'sigue', 'toma'); found('cmd', 'Siéntate y dímelo.', 'siéntate', 'dímelo'); found('cmd', 'Cortad las patatas y batid los huevos.', 'cortad', 'batid');
  found('cmd', 'Señora, siga todo recto, cruce la plaza y gire a la izquierda.', 'siga', 'cruce', 'gire'); found('cmd', 'No te preocupes. Ven y no corras.', 'no te preocupes', 'ven', 'no corras'); found('cmd', 'Te duele la cabeza, descansa un poco.', 'descansa'); found('cmd', 'Sé amable.', 'sé');
});
test('telling is not ordering', () => {
  for (const t of ['Mi hermano vive en Lima, trabaja en un banco y come mucho.', 'Mi hermana toma el tren y habla con todos.', '¿Está lejos la playa?', 'Sé que es difícil.', 'Entré en el bar y acabé cenando.', 'Te digo que no corras.', 'Quiero que descanses, bebas agua y duermas.', 'Le recomiendo que descanse, beba agua y duerma.', 'Depende del dinero.']) found('cmd', t);
});
test('the subjunctive needs something to hang on, and a command isn\'t one', () => {
  found('sub', 'Quiero que vengas y que no te rías.', 'vengas', 'rías'); found('sub', 'En cuanto llegue, te llamo.', 'llegue'); found('sub', 'Espero que te sientas mejor.', 'sientas'); found('sub', 'No corras. Perdone.'); found('sub', 'Creo que no te cree.'); found('sub', 'Espero que hayas dormido bien.', 'hayas');
});
test('“hablamos” is the past only when the text is about the past', () => { found('pret', 'Vivimos en Lima y hablamos español.'); found('pret', 'Ayer visitamos a mi abuela.', 'visitamos'); found('pret', 'Fui al río y nadamos.', 'fui', 'nadamos'); });
test('every extra verb can be conjugated, and none is there twice', () => {
  assert.ok(Object.keys(MORE).length > 450); for (const [k, v] of Object.entries(MORE)) { assert.ok(!VERBS[k], k); for (const t of ['pres', 'pret', 'imp', 'fut', 'cond', 'sub', 'isub']) { const f = conjugate(v, t); assert.ok(f.length === 6 && f.every((x) => /^\p{Ll}+$/u.test(x)), `${k} ${t}: ${f}`); } }
  const is = (inf, t, text) => assert.equal(conjugate(MORE[inf], t).filter(Boolean).join(' '), text); is('construir', 'pres', 'construyo construyes construye construimos construís construyen'); is('continuar', 'sub', 'continúe continúes continúe continuemos continuéis continúen'); is('despedir', 'pret', 'despedí despediste despidió despedimos despedisteis despidieron'); is('proponer', 'cmd', 'propón proponga propongamos proponed propongan'); is('reír', 'pret', 'reí reíste rio reímos reísteis rieron'); is('andar', 'isub', 'anduviera anduvieras anduviera anduviéramos anduvierais anduvieran');
});
