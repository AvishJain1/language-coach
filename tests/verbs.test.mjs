import test from 'node:test';
import assert from 'node:assert/strict';
import { VERBS, TENSES, forms, form, participle } from '../js/verbs.js';
import { BANK, SETS, drillCard, markForm, round, tally, weakest, whyForm } from '../js/drills.js';

const is = (inf, tense, text) => assert.equal(forms(inf, tense).filter(Boolean).join(' '), text, `${inf} ${tense}`);

test('regular verbs in every simple tense', () => {
  is('hablar', 'pres', 'hablo hablas habla hablamos habláis hablan'); is('comer', 'pres', 'como comes come comemos coméis comen'); is('vivir', 'pres', 'vivo vives vive vivimos vivís viven');
  is('hablar', 'pret', 'hablé hablaste habló hablamos hablasteis hablaron'); is('comer', 'pret', 'comí comiste comió comimos comisteis comieron');
  is('hablar', 'imp', 'hablaba hablabas hablaba hablábamos hablabais hablaban'); is('vivir', 'imp', 'vivía vivías vivía vivíamos vivíais vivían');
  is('comer', 'fut', 'comeré comerás comerá comeremos comeréis comerán'); is('vivir', 'cond', 'viviría vivirías viviría viviríamos viviríais vivirían');
  is('hablar', 'sub', 'hable hables hable hablemos habléis hablen'); is('vivir', 'isub', 'viviera vivieras viviera viviéramos vivierais vivieran'); is('hablar', 'cmd', 'habla hable hablemos hablad hablen');
});
test('irregular verbs', () => {
  is('ser', 'pres', 'soy eres es somos sois son'); is('ir', 'pret', 'fui fuiste fue fuimos fuisteis fueron'); is('ir', 'imp', 'iba ibas iba íbamos ibais iban'); is('hacer', 'pret', 'hice hiciste hizo hicimos hicisteis hicieron'); is('decir', 'pret', 'dije dijiste dijo dijimos dijisteis dijeron');
  is('tener', 'pres', 'tengo tienes tiene tenemos tenéis tienen'); is('tener', 'fut', 'tendré tendrás tendrá tendremos tendréis tendrán'); is('dormir', 'sub', 'duerma duermas duerma durmamos durmáis duerman'); is('pedir', 'pret', 'pedí pediste pidió pedimos pedisteis pidieron');
  is('leer', 'pret', 'leí leíste leyó leímos leísteis leyeron'); is('oír', 'pres', 'oigo oyes oye oímos oís oyen'); is('buscar', 'sub', 'busque busques busque busquemos busquéis busquen'); is('empezar', 'pret', 'empecé empezaste empezó empezamos empezasteis empezaron');
  is('hacer', 'cmd', 'haz haga hagamos haced hagan'); is('decir', 'isub', 'dijera dijeras dijera dijéramos dijerais dijeran'); is('saber', 'sub', 'sepa sepas sepa sepamos sepáis sepan'); is('poder', 'cond', 'podría podrías podría podríamos podríais podrían'); is('ver', 'imp', 'veía veías veía veíamos veíais veían'); is('conocer', 'sub', 'conozca conozcas conozca conozcamos conozcáis conozcan');
  for (const [v, p] of Object.entries({ hacer: 'hecho', ver: 'visto', decir: 'dicho', escribir: 'escrito', volver: 'vuelto', abrir: 'abierto', romper: 'roto', leer: 'leído', ser: 'sido', ir: 'ido', oír: 'oído', morir: 'muerto', poner: 'puesto' })) assert.equal(participle(v), p);
});
test('longer tenses and reflexive verbs', () => {
  assert.equal(form('levantarse', 'pres', 0), 'me levanto'); assert.equal(form('levantarse', 'near', 1), 'te vas a levantar'); assert.equal(form('hacer', 'perf', 3), 'hemos hecho'); assert.equal(form('ver', 'psub', 3), 'hubiéramos visto'); assert.equal(form('acostarse', 'plup', 5), 'se habían acostado');
});
test('every verb has six forms in every tense', () => { for (const v of Object.keys(VERBS)) for (const t of Object.keys(TENSES)) { const f = forms(v, t); assert.equal(f.length, 6, `${v} ${t}`); assert.ok(f.every((x, i) => (t === 'cmd' && !i ? x === null : /^[\p{Ll} ]+$/u.test(x))), `${v} ${t}: ${f}`); } });

test('every drill has one right answer among different ones, a gap to fill and a reason', () => {
  for (const [mode, by] of Object.entries(BANK)) for (const [tense, list] of Object.entries(by)) list.forEach((x, i) => {
    const c = drillCard(`${mode}:${tense}:${i}`); assert.ok(TENSES[tense] && c.why.length > 12, c.id);
    if (mode === 'spot') assert.match(c.q, /\[[^\]]+\]/); else assert.equal(c.q.split('___').length, 2, c.q);
    if (c.opts) { assert.ok(c.opts.length >= 3, c.id); assert.equal(new Set(c.opts.map((o) => o.toLowerCase())).size, c.opts.length, c.id); } else assert.match(c.from, /\[[^\]]+\]/);
  });
  for (const t of Object.keys(TENSES)) for (const mode of ['spot', 'ctx', 'turn']) assert.ok(BANK[mode][t]?.length >= 3, `${mode} ${t}`);
});
test('a form that opens its sentence gets a capital', () => { const c = Object.values(BANK.ctx).flatMap((l, k) => l.map((x, i) => drillCard(`ctx:${Object.keys(BANK.ctx)[k]}:${i}`))).filter((x) => /^[¿¡]?___/.test(x.q)); assert.ok(c.length > 3); for (const x of c) assert.match(x.opts[0], /^\p{Lu}/u); });
test('the spotting choices stay inside the tenses you are studying when they can', () => { const c = drillCard('spot:pret:0', SETS.a2); assert.equal(c.opts[0], 'Preterite'); assert.ok(c.opts.every((o) => SETS.a2.some((t) => TENSES[t][0] === o))); assert.equal(drillCard('spot:pres:0', SETS.a1).opts.length, 4); });
test('marking a typed form: pronouns, whole sentences, other endings, accents', () => {
  const c = drillCard('conj:hablar:pret:2'); const m = (t, card = c) => markForm(t, card);
  assert.ok(m('habló').right); assert.ok(m('Ella habló.').right); assert.ok(!m('hablé').right); assert.ok(!m('').right);
  assert.deepEqual([m('hablo').right, /present with yo/.test(m('hablo').note)], [false, true]);
  assert.deepEqual(m('hablabamos', drillCard('conj:hablar:imp:3')), { right: true, note: 'accent' });
  assert.ok(m('hablase', drillCard('conj:hablar:isub:2')).right); assert.ok(m('hubiésemos hablado', drillCard('conj:hablar:psub:3')).right);
  const t = drillCard('turn:pret:0'); assert.ok(m('comí', t).right); assert.ok(m('Ayer comí en casa de Ana.', t).right); assert.ok(!m('Ayer como en casa de Ana', t).right);
});
test('a round is ten different questions from the tenses asked for', () => {
  for (const mode of ['spot', 'ctx', 'conj', 'turn', 'mix']) for (const set of Object.values(SETS)) { const r = round({ mode, tenses: set, vosotros: false, hard: true }); assert.ok(r.length >= (set.length > 2 || mode === 'conj' ? 10 : 6), `${mode} ${r.length}`); assert.equal(new Set(r).size, r.length); for (const id of r) { const c = drillCard(id, set); assert.ok(c && set.includes(c.tense), id); assert.ok(!(mode === 'conj' && c.who === 4)); } }
});
test('weak tenses come up more, and the running score forgets old answers', () => {
  const s = {}; for (let i = 0; i < 12; i++) { tally(s, 'pret', false); tally(s, 'pres', true); } assert.equal(weakest(s, SETS.a2), 'pret'); assert.equal(weakest({}, SETS.a2), null);
  let n = 0; for (let i = 0; i < 60; i++) n += round({ mode: 'conj', tenses: ['pres', 'pret'], stats: s.tense }).filter((x) => x.includes(':pret:')).length; assert.ok(n / 600 > 0.6, n / 600);
  for (let i = 0; i < 60; i++) tally(s, 'pret', true); assert.ok(s.tense.pret[1] <= 40 && s.tense.pret[0] / s.tense.pret[1] > 0.85);
});
test('there is a reason for every form of every verb', () => { for (const v of Object.keys(VERBS)) for (const t of Object.keys(TENSES)) for (let w = t === 'cmd' ? 1 : 0; w < 6; w++) { const y = whyForm(v, t, w); assert.ok(y.length > 15 && !/undefined|null|NaN/.test(y), `${v} ${t} ${w}: ${y}`); } });
