// The Tenses page: drills in four kinds, how each tense is going, and a guide to every tense.
import { h, icon } from './ui.js';
import { S, store, go, chrome, hear, tag, plural } from './common.js';
import { TENSES, forms, participle } from './verbs.js';
import { MODES, SETS, PEOPLE, ORDERED, CLUES, round, weakest } from './drills.js';
import { LEVELS } from './ladder.js';
import { PHASES } from './es-myp.js';
import { phrase } from './course.js';
import { begin } from './run.js';

const low = (t) => TENSES[t][0].toLowerCase();
const spain = () => tag() !== 'es-MX';
const RUNGS = ['a1', 'a2', 'b1', 'b2'];
const setNow = () => { const d = S().settings.drill; return RUNGS.includes(d.set) ? d.set : RUNGS[Math.min(3, Math.max(0, LEVELS.indexOf(S().cefr.level || 'a2')))]; };
const PAIRS = [['pret', 'imp'], ['perf', 'pret'], ['fut', 'near'], ['pres', 'sub'], ['fut', 'cond'], ['cond', 'isub'], ['cperf', 'psub']];

/* ---------- What each tense is for ---------- */
// uses: [when, Spanish, English]. twin: the tense it gets mixed up with, and how to tell them apart. odd: verbs worth learning by heart.
export const GUIDE = {
  pres: { how: 'Take off -ar, -er or -ir and add the ending for the person.', uses: [['What\'s true now', 'Vivo en Lima.', 'I live in Lima.'], ['Habits', 'Desayuno a las siete.', 'I have breakfast at seven.'], ['Plans that are fixed', 'Mañana jugamos en casa.', 'We\'re playing at home tomorrow.']], note: 'Lots of common verbs change in the middle, except with nosotros and vosotros: “quiero”, but “queremos”.', odd: 'ser estar ir tener querer poder hacer' },
  near: { how: 'A form of “ir”, then “a”, then the infinitive, which never changes.', uses: [['Plans', 'Vamos a comer fuera.', 'We\'re going to eat out.'], ['Something you can see coming', 'Va a llover.', 'It\'s going to rain.']], twin: ['fut', 'In conversation, “voy a” is more common. The future tense sounds more formal or more distant, or makes a promise.'] },
  perf: { how: 'A form of “haber”, then the participle: -ado for -ar verbs, -ido for the others. Keep the two together.', uses: [['A time that isn\'t over', 'Esta semana he dormido mal.', 'I\'ve slept badly this week.'], ['Whether it has ever happened', '¿Has probado el ceviche?', 'Have you tried ceviche?']], twin: ['pret', 'In most of Spain, the perfect covers today and this week, and the preterite covers what\'s over. In most of Latin America the preterite does both: “¿Ya comiste?”'], parts: true },
  pret: { how: 'Take off -ar, -er or -ir and add the ending. In regular verbs the stress falls on the end: “hablé”, “habló”.', uses: [['One finished event', 'Ayer llamé a Ana.', 'I called Ana yesterday.'], ['One thing after another', 'Llegó, comió y se fue.', 'He arrived, ate and left.'], ['Something with a clear end', 'Viví allí dos años.', 'I lived there for two years.']], twin: ['imp', 'The preterite moves the story on. The imperfect paints what was already there. “Llovía cuando salimos”: the rain is the scene, and going out is what happened.'], odd: 'ser hacer tener estar decir poder venir dar' },
  imp: { how: 'Take off -ar and add -aba, or take off -er or -ir and add -ía. Only “ser”, “ir” and “ver” are irregular.', uses: [['What used to happen', 'Íbamos al río cada verano.', 'We used to go to the river every summer.'], ['What was going on', 'Dormía cuando sonó el teléfono.', 'I was asleep when the phone rang.'], ['Age, time and feelings in the past', 'Tenía ocho años y estaba contento.', 'I was eight, and I was happy.']], twin: ['pret', 'Ask yourself: is this the scene, or the next thing that happened? The scene is imperfect.'], odd: 'ser ir ver' },
  plup: { how: 'Había, habías, había, habíamos, habíais or habían, then the participle.', uses: [['What had happened before another moment in the past', 'Cuando llegamos, el tren ya había salido.', 'When we arrived, the train had already left.']], twin: ['perf', '“He comido” looks back from now. “Había comido” looks back from a moment in the past.'], parts: true },
  fut: { how: 'Keep the whole infinitive and add the ending. A few verbs shorten first.', uses: [['What will happen', 'El año que viene viviremos en Quito.', 'Next year we\'ll live in Quito.'], ['Promises', 'Te llamaré.', 'I\'ll call you.'], ['A guess about now', 'Serán las ocho.', 'It must be about eight.']], twin: ['near', 'For an everyday plan, people usually say “voy a”. The future suits promises, forecasts and guesses.'], short: true },
  cond: { how: 'Keep the whole infinitive and add the -ía endings. The same verbs shorten as in the future.', uses: [['What would happen', 'Con más tiempo, leería más.', 'With more time, I\'d read more.'], ['Polite requests', '¿Podrías ayudarme?', 'Could you help me?'], ['Advice', 'Yo hablaría con ella.', 'I\'d talk to her.']], twin: ['imp', 'Both have -ía. The conditional keeps the whole infinitive in front of it: “comía” is “was eating”, and “comería” is “would eat”.'], short: true },
  cmd: { how: 'To a friend, use the ella form of the present: “habla”, “come”, “escribe”. With usted, ustedes and nosotros, and after “no”, use the subjunctive.', uses: [['Instructions', 'Corta la cebolla.', 'Chop the onion.'], ['Invitations and advice', 'Ven con nosotros.', 'Come with us.'], ['Telling someone not to', 'No corras.', 'Don\'t run.']], note: 'Eight verbs have a short form for tú: di, haz, pon, sal, sé, ten, ve and ven.', twin: ['pres', '“Habla” can be a statement or a command. A pronoun on the end gives the command away: “háblame”.'], odd: 'decir hacer ir poner salir ser tener venir' },
  sub: { how: 'Take yo in the present, drop the -o, and swap the vowel: -ar verbs take e, and the others take a.', uses: [['After a wish', 'Quiero que vengas.', 'I want you to come.'], ['After a doubt', 'No creo que llueva.', 'I don\'t think it\'ll rain.'], ['After a feeling', 'Me alegra que estés aquí.', 'I\'m glad you\'re here.'], ['After “cuando”, about the future', 'Cuando llegues, llámame.', 'Call me when you arrive.']], twin: ['pres', 'If the first half says it\'s a fact (“sé que”, “creo que”), use the ordinary present. If it wants it, doubts it or feels something about it, use the subjunctive.'], odd: 'ser ir estar haber saber dar tener hacer' },
  isub: { how: 'Take ellos in the preterite, drop -ron, and add -ra, -ras, -ra, -ramos, -rais or -ran. The -se endings (“hablase”) mean the same.', uses: [['After “si”, for something unreal', 'Si tuviera dinero, viajaría.', 'If I had money, I\'d travel.'], ['After a wish or a doubt in the past', 'Quería que vinieras.', 'I wanted you to come.'], ['After “como si”', 'Habla como si lo supiera todo.', 'She talks as if she knew everything.']], twin: ['cond', 'In an “if” sentence they share the work. “Si” takes the subjunctive, and the other half takes the conditional: “Si pudiera, iría”.'], odd: 'ser tener hacer decir poder estar' },
  cperf: { how: 'Habría, habrías, habría, habríamos, habríais or habrían, then the participle.', uses: [['What would have happened, but didn\'t', 'Yo lo habría hecho de otra manera.', 'I\'d have done it another way.']], twin: ['psub', 'In an “if” sentence they share the work. “Si me hubieras llamado, habría ido”: you didn\'t call, so I didn\'t go.'], parts: true },
  psub: { how: 'Hubiera, hubieras, hubiera, hubiéramos, hubierais or hubieran, then the participle.', uses: [['After “si”, about a past that can\'t be changed', 'Si lo hubiera sabido, te lo habría dicho.', 'If I\'d known, I\'d have told you.'], ['A regret, after “ojalá”', 'Ojalá hubiera estudiado más.', 'I wish I\'d studied more.']], twin: ['isub', '“Si tuviera” is about now. “Si hubiera tenido” is about then.'], parts: true },
};
const PARTS = 'abrir decir escribir hacer morir poner romper ver volver'.split(' ');
const SHORT = 'decir hacer poder poner querer saber salir tener venir'.split(' ');

/* ---------- The page ---------- */
export function tensesPage() {
  const s = S(); const { mode } = s.settings.drill; const set = setNow(); const list = SETS[set]; const weak = weakest(s, list); const pairs = PAIRS.filter((p) => p.every((t) => list.includes(t)));
  chrome(h`<h1>Tenses</h1><p class="lead">Spot them, choose them, build them, and move a sentence from one to another. Every answer tells you why.</p>
    <section class="bub me drill"><div class="rungs" role="group" aria-label="Kind of drill">${['mix', 'spot', 'ctx', 'conj', 'turn'].map((k) => [k, MODES[k]]).map(([k, [n]]) => h`<button type="button" data-tn="mode:${k}" aria-pressed="${k === mode}">${n}</button>`)}</div><p>${MODES[mode][1]}</p>
      <div class="rungs" role="group" aria-label="Tenses up to">${RUNGS.map((l) => h`<button type="button" data-tn="set:${l}" aria-pressed="${l === set}">${l === 'a1' ? 'A1' : `Up to ${l.toUpperCase()}`}</button>`)}</div><p>${list.length < 4 ? `The ${list.map(low).join(' and the ')}.` : `${list.length} tenses. The ones you get wrong come up more often.`}</p>
      <a class="btn primary" href="#/drill/${mode}/${set}">Start ten questions</a></section>
    ${weak ? h`<p class="tip"><b>The ${low(weak)} needs the most work.</b> You got ${plural(s.tense[weak][0], 'answer')} right out of the last ${s.tense[weak][1]}. <a href="#/drill/mix/${weak}">Practise it alone</a> or <a href="#/tenses/${weak}">read how it works</a>.</p>` : ''}
    ${pairs.length ? h`<h2 class="sec">Easily mixed up</h2><div class="row wrap pairs">${pairs.map((p) => h`<a class="btn" href="#/drill/ctx/${p.join('+')}">${TENSES[p[0]][0]} or ${low(p[1])}</a>`)}</div>` : ''}
    <h2 class="sec">How each one works</h2><div class="book guide">${Object.keys(TENSES).map((t) => { const x = s.tense[t]; return h`<a href="#/tenses/${t}" class="${list.includes(t) ? '' : 'later'}"><span class="grow"><b>${TENSES[t][0]} <span lang="es">${TENSES[t][1]}</span></b><span>${TENSES[t][2]}</span></span>${x?.[1] ? h`<span class="score">${x[0]} of ${x[1]}<span class="xpbar"><i style="width:${(x[0] / x[1]) * 100}%"></i></span></span>` : ''}${icon('right')}</a>`; })}</div>`, 'tenses');
}
/** Which people a table shows. Mexican Spanish has no vosotros, and a command has no "yo". */
const rowsFor = (t) => (t === 'cmd' ? ORDERED : PEOPLE).map((p, i) => [p, i]).filter(([p, i]) => p && (i !== 4 || spain()));
// For "let's go", people say "vamos", not "vayamos".
const cell = (v, t, i) => (v === 'ir' && t === 'cmd' && i === 3 ? 'vamos' : forms(v, t)[i]);
function table(t, verbs, caption) {
  return h`<div class="scroll"><table class="conj"><caption>${caption}</caption><thead><tr><td></td>${verbs.map((v) => h`<th scope="col" lang="es">${v}</th>`)}</tr></thead><tbody>${rowsFor(t).map(([p, i]) => h`<tr><th scope="row" lang="es">${p}</th>${verbs.map((v) => h`<td lang="es">${cell(v, t, i)}</td>`)}</tr>`)}</tbody></table></div>`;
}
export function guidePage(t) {
  const g = GUIDE[t]; if (!g) { go('tenses'); return; } const odd = g.odd?.split(' ') || [];
  chrome(h`<p class="crumb"><a href="#/tenses">Tenses</a></p><h1>${TENSES[t][0]}</h1><p class="lead">${TENSES[t][2]} In Spanish it's called the <span lang="es">${TENSES[t][1]}</span>.</p><div class="row wrap go"><a class="btn primary" href="#/drill/mix/${t}">Practise it</a>${g.twin ? h`<a class="btn" href="#/drill/ctx/${t}+${g.twin[0]}">${TENSES[t][0]} or ${low(g.twin[0])}?</a>` : ''}</div>
    <h2 class="sec">When to use it</h2><div class="bub text rule">${g.uses.map(([w, es, en]) => h`<div class="eg">${hear(es, 'tiny')}<div><small>${w}</small><b lang="es">${es}</b><span>${en}</span></div></div>`)}<p class="muted">Words that often come with it: <span lang="es">${CLUES[t]}</span>.</p></div>
    <h2 class="sec">How to build it</h2><div class="bub text rule"><p>${g.how}</p>${table(t, ['hablar', 'comer', 'vivir'], 'Regular verbs')}${g.note ? h`<p>${g.note}</p>` : ''}
      ${odd.length ? [odd.slice(0, 4), odd.slice(4)].filter((x) => x.length).map((x, i) => table(t, x, i ? 'More of them' : t === 'imp' ? 'The only three irregular verbs' : 'Irregular verbs worth knowing by heart')) : ''}
      ${g.parts ? h`<p>Learn these participles by heart: ${PARTS.map((v, i) => h`${i ? ', ' : ''}<b lang="es">${participle(v)}</b> (${v})`)}.</p>` : ''}${g.short ? h`<p>These shorten before the ending: ${SHORT.map((v, i) => h`${i ? ', ' : ''}<b lang="es">${forms(v, t)[0]}</b> (${v})`)}.</p>` : ''}</div>
    ${g.twin ? h`<h2 class="sec">Or is it the ${low(g.twin[0])}?</h2><div class="bub text rule"><p>${g.twin[1]}</p><p><a href="#/tenses/${g.twin[0]}">See the ${low(g.twin[0])}</a></p></div>` : ''}`, 'tenses');
}

/* ---------- A round of drills ---------- */
/** where is a level (a2), an MYP phase (p3), or tenses joined with a plus (pret+imp). */
export function drill(mode, where) {
  const phase = PHASES.find((p) => p.id === where); const tenses = phase ? phase.drill : SETS[where] || where.split('+').filter((t) => TENSES[t]); if (!MODES[mode] || !tenses.length) { go('tenses'); return; }
  const hard = phase ? where >= 'p4' : ['b1', 'b2', 'c1', 'c2'].includes(where); const ids = round({ mode, tenses, vosotros: spain(), hard, stats: S().tense });
  const within = tenses.length > 1 ? tenses : null; const home = phase ? ['myp', `Phase ${where[1]}`] : tenses.length === 1 ? [`tenses/${tenses[0]}`, 'The guide'] : ['tenses', 'Tenses'];
  begin(`drill:${mode}:${where}`, [], ids.map((id) => ({ id, kind: phrase(id).kind, within })), () => { const w = weakest(S(), tenses); return { next: [`drill/${mode}/${where}`, 'Ten more'], home, note: w && tenses.length > 1 ? h`The ${low(w)} is the one to watch. <a href="#/tenses/${w}">Read how it works</a>.` : '' }; });
}
export function tensesClick(t) {
  const [what, x] = (t.dataset.tn || '').split(':'); if (!x) return false; store.update((s) => { s.settings.drill = { ...s.settings.drill, [what]: x }; }); const y = scrollY; tensesPage(); scrollTo(0, y); document.querySelector(`[data-tn="${what}:${x}"]`)?.focus({ preventScroll: true }); return true;
}
