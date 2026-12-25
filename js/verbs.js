// Spanish verbs: builds every form from a few facts about each verb. Pure logic, no DOM. Finding tenses in a text is in spotting.js.
export const WHO = ['yo', 'tú', 'ella', 'nosotros', 'vosotros', 'ellos'];
export const TENSES = {
  pres: ['Present', 'presente', 'What happens now, or as a habit.'], near: ['Near future', 'futuro próximo', 'What is going to happen: ir + a + the infinitive.'], perf: ['Present perfect', 'pretérito perfecto', 'What has happened, in a time that isn\'t over: haber + the participle.'],
  pret: ['Preterite', 'pretérito indefinido', 'What happened once, and finished.'], imp: ['Imperfect', 'pretérito imperfecto', 'What used to happen, or was going on.'], plup: ['Pluperfect', 'pluscuamperfecto', 'What had already happened before something else in the past.'],
  fut: ['Future', 'futuro simple', 'What will happen, or what is probably true.'], cond: ['Conditional', 'condicional', 'What would happen, and polite requests.'], cmd: ['Command', 'imperativo', 'Telling someone to do something.'],
  sub: ['Present subjunctive', 'presente de subjuntivo', 'After wishes, doubts, feelings, and “cuando” about the future.'], isub: ['Imperfect subjunctive', 'imperfecto de subjuntivo', 'After “si” in unreal conditions, and after past wishes.'], cperf: ['Conditional perfect', 'condicional compuesto', 'What would have happened.'], psub: ['Pluperfect subjunctive', 'pluscuamperfecto de subjuntivo', 'After “si” about a past that didn\'t happen.'],
};
const REG = { pres: { a: 'o as a amos áis an', e: 'o es e emos éis en', i: 'o es e imos ís en' }, pret: { a: 'é aste ó amos asteis aron', e: 'í iste ió imos isteis ieron', i: 'í iste ió imos isteis ieron' }, imp: { a: 'aba abas aba ábamos abais aban', e: 'ía ías ía íamos íais ían', i: 'ía ías ía íamos íais ían' }, sub: { a: 'e es e emos éis en', e: 'a as a amos áis an', i: 'a as a amos áis an' } };
const FUT = 'é ás á emos éis án'.split(' '); const COND = 'ía ías ía íamos íais ían'.split(' ');
const HAB = { perf: 'he has ha hemos habéis han', plup: 'había habías había habíamos habíais habían', cperf: 'habría habrías habría habríamos habríais habrían', psub: 'hubiera hubieras hubiera hubiéramos hubierais hubieran' };
// inf: English | stem change | anything irregular
const DATA = `hablar: speak
estudiar: study
trabajar: work
llamar: call
comprar: buy
viajar: travel
visitar: visit
escuchar: listen to
ayudar: help
cocinar: cook
bailar: dance
cantar: sing
ganar: win
terminar: finish
llevar: take
mirar: look at
esperar: wait for
necesitar: need
caminar: walk
nadar: swim
preparar: prepare
invitar: invite
dejar: leave
limpiar: clean
descansar: rest
cambiar: change
quedar: stay
olvidar: forget
buscar: look for
sacar: take out
tocar: play
explicar: explain
llegar: arrive
pagar: pay
jugar: play | ue
empezar: start | ie
cerrar: close | ie
pensar: think | ie
encontrar: find | ue
contar: tell | ue
recordar: remember | ue
costar: cost | ue
despertar: wake | ie
comer: eat
beber: drink
aprender: learn
correr: run
vender: sell
comprender: understand
responder: answer
creer: believe
leer: read
perder: lose | ie
entender: understand | ie
volver: return | ue | part=vuelto
vivir: live
abrir: open | | part=abierto
pasar: spend
cenar: have dinner
desayunar: have breakfast
gritar: shout
enseñar: teach
usar: use
odiar: hate
lavar: wash
pintar: paint
practicar: practise
celebrar: celebrate
regalar: give as a present
mejorar: improve
reciclar: recycle
plantar: plant
ahorrar: save
gastar: spend
intentar: try
evitar: avoid
aceptar: accept
enviar: send
probar: try | ue
soñar: dream | ue
mostrar: show | ue
sonar: ring | ue
volar: fly | ue
calentar: heat | ie
deber: owe
romper: break | | part=roto
meter: put in
caer: fall | | yo=caigo
nacer: be born | | yo=nazco
ofrecer: offer | | yo=ofrezco
proteger: protect | | yo=protejo
recoger: pick up | | yo=recojo
valer: be worth | | yo=valgo fut=valdr
discutir: argue
permitir: allow
cumplir: keep
oír: hear | | fut=oir
seguir: follow | i | yo=sigo
repetir: repeat | i
mentir: lie | ie
morir: die | ue | part=muerto
traducir: translate | | yo=traduzco pret=traduj
escribir: write | | part=escrito
subir: go up
recibir: receive
decidir: decide
compartir: share
dormir: sleep | ue
pedir: ask for | i
servir: serve | i
sentir: feel | ie
preferir: prefer | ie
elegir: choose | i | yo=elijo
conocer: know | | yo=conozco
parecer: seem | | yo=parezco
crecer: grow | | yo=crezco
conducir: drive | | yo=conduzco pret=conduj
salir: go out | | yo=salgo fut=saldr tu=sal
poner: put | | yo=pongo pret=pus fut=pondr tu=pon part=puesto
hacer: do | | yo=hago pret=hic fut=har tu=haz part=hecho
tener: have | ie | yo=tengo pret=tuv fut=tendr tu=ten
venir: come | ie | yo=vengo pret=vin fut=vendr tu=ven
poder: be able to | ue | pret=pud fut=podr
querer: want | ie | pret=quis fut=querr
saber: know | | yo=sé pret=sup fut=sabr sub=sep
traer: bring | | yo=traigo pret=traj part=traído
decir: say | i | yo=digo pret=dij fut=dir tu=di part=dicho
ver: see | | yo=veo part=visto
dar: give
estar: be | | pret=estuv
ser: be
ir: go
haber: have
levantarse: get up
acostarse: go to bed | ue
ducharse: shower
vestirse: get dressed | i
sentarse: sit down | ie
quedarse: stay
irse: leave
divertirse: have fun | ie`;
const FIXED = {
  ser: { pres: 'soy eres es somos sois son', imp: 'era eras era éramos erais eran', pret: 'fui fuiste fue fuimos fuisteis fueron', sub: 'sea seas sea seamos seáis sean', tu: 'sé', part: 'sido' },
  ir: { pres: 'voy vas va vamos vais van', imp: 'iba ibas iba íbamos ibais iban', pret: 'fui fuiste fue fuimos fuisteis fueron', sub: 'vaya vayas vaya vayamos vayáis vayan', tu: 've', part: 'ido' },
  estar: { pres: 'estoy estás está estamos estáis están', sub: 'esté estés esté estemos estéis estén' }, dar: { pres: 'doy das da damos dais dan', pret: 'di diste dio dimos disteis dieron', sub: 'dé des dé demos deis den' },
  oír: { pres: 'oigo oyes oye oímos oís oyen', sub: 'oiga oigas oiga oigamos oigáis oigan' }, enviar: { pres: 'envío envías envía enviamos enviáis envían', sub: 'envíe envíes envíe enviemos enviéis envíen' },
  ver: { pres: 'veo ves ve vemos veis ven', imp: 'veía veías veía veíamos veíais veían', pret: 'vi viste vio vimos visteis vieron' }, haber: { pres: 'he has ha hemos habéis han', pret: 'hube hubiste hubo hubimos hubisteis hubieron', sub: 'haya hayas haya hayamos hayáis hayan', fut: 'habr' },
};
export const VERBS = Object.fromEntries(DATA.split('\n').map((l) => { const [inf, rest] = l.split(': '); const [en, ch = '', more = ''] = rest.split('|').map((x) => x.trim()); const base = inf.replace(/se$/, ''); return [inf, { inf, en, ch, base, me: base !== inf, ...Object.fromEntries(more.split(' ').filter(Boolean).map((x) => x.split('='))), ...(FIXED[base] || {}) }]; }));
const lastSwap = (stem, from, to) => { const i = stem.lastIndexOf(from); return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + from.length); };
const change = (stem, ch) => (ch === 'ie' ? lastSwap(stem, 'e', 'ie') : ch === 'ue' ? lastSwap(stem, stem === 'jug' ? 'u' : 'o', 'ue') : ch === 'i' ? lastSwap(stem, 'e', 'i') : stem);
const soften = (stem, inf) => (/car$/.test(inf) ? stem.replace(/c$/, 'qu') : /gar$/.test(inf) ? stem.replace(/g$/, 'gu') : /zar$/.test(inf) ? stem.replace(/z$/, 'c') : stem);
const cache = new Map();
/** Six forms of a verb in a tense, without pronouns. Commands have no "yo". */
export const forms = (inf, tense) => conjugate(VERBS[inf], tense);
export const participle = (inf) => partOf(VERBS[inf]);
/** The same from the facts about a verb: { inf, base, ch: stem change, and anything irregular }. */
export function conjugate(v, tense) {
  const key = `${v.inf} ${tense}`; if (cache.has(key)) return cache.get(key); const b = v.base; const t = b.at(-2).replace('í', 'i'); const stem = b.slice(0, -2); const end = (k) => REG[k][t].split(' '); const slim = v.ch && t === 'i' ? (v.ch === 'ue' ? lastSwap(stem, 'o', 'u') : lastSwap(stem, 'e', 'i')) : stem; let out;
  if (HAB[tense]) out = HAB[tense].split(' ').map((x) => `${x} ${partOf(v)}`);
  else if (tense === 'near') out = 'voy vas va vamos vais van'.split(' ').map((x) => `${x} a ${b}`);
  else if (typeof v[tense] === 'string' && v[tense].includes(' ')) out = v[tense].split(' ');
  else if (tense === 'pres') { const st = change(stem, v.ch); out = end('pres').map((e, i) => (i === 0 && v.yo ? v.yo : ([3, 4].includes(i) ? stem : st) + e)); }
  else if (tense === 'imp') out = end('imp').map((e) => stem + e);
  else if (tense === 'fut' || tense === 'cond') { const st = v.fut || b; out = (tense === 'fut' ? FUT : COND).map((e) => st + e); }
  else if (tense === 'pret') {
    if (v.pret) out = ['e', 'iste', 'o', 'imos', 'isteis', v.pret.endsWith('j') ? 'eron' : 'ieron'].map((e, i) => (b === 'hacer' && i === 2 ? 'hizo' : v.pret + e));
    else out = end('pret').map((e, i) => { if (i === 0) return soften(stem, b) + e; if (/[aeo]$/.test(stem) && t !== 'a') return stem + ({ ió: 'yó', ieron: 'yeron', iste: 'íste', imos: 'ímos', isteis: 'ísteis' }[e] || e); return ([2, 5].includes(i) ? slim : stem) + e; });
  } else if (tense === 'sub') {
    if (v.sub) out = end('sub').map((e) => v.sub + e); else { const yo = conjugate(v, 'pres')[0]; const st = soften(yo.slice(0, -1), b); const flat = v.yo ? st : soften(t === 'i' ? slim : stem, b); out = end('sub').map((e, i) => ([3, 4].includes(i) ? flat : st) + e); }
  } else if (tense === 'isub') { const st = conjugate(v, 'pret')[5].slice(0, -3); out = ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => (i === 3 ? st.replace(/[ae]$/, (x) => ({ a: 'á', e: 'é' }[x])) : st) + e); }
  else if (tense === 'cmd') { const s = conjugate(v, 'sub'); out = [null, v.tu || conjugate(v, 'pres')[2], s[2], s[3], `${b.slice(0, -1)}d`, s[5]]; }
  cache.set(key, out); return out;
}
function partOf(v) { if (v.part) return v.part; const stem = v.base.slice(0, -2); return /ar$/.test(v.base) ? `${stem}ado` : /[aeo]$/.test(stem) ? `${stem}ído` : `${stem}ido`; }
const ME = ['me', 'te', 'se', 'nos', 'os', 'se'];
/** One form, with its pronoun if the verb is reflexive. Reflexive commands aren't built. */
export const form = (inf, tense, who) => (VERBS[inf].me ? `${ME[who]} ` : '') + forms(inf, tense)[who];
