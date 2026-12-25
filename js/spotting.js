// Finds which tenses a text uses, so the writing check can say "Found: comí, jugamos". It goes by the verb forms and a few words around them; it doesn't understand the sentence. Pure logic, no DOM.
import { VERBS, conjugate } from './verbs.js';

/* ---------- More verbs that people write with. They're spotted in a text, but never drilled. ---------- */
// Written verb/stem change/anything irregular. ú and í mark verbs like continuar and enviar, y ones like construir.
const ALSO = `girar cruzar tomar bajar doblar voltear continuar/ú entrar andar//pret=anduv montar aparcar manejar estacionar reservar preguntar contestar charlar conversar platicar felicitar saludar presentar dibujar grabar publicar navegar descargar chatear bloquear actualizar registrar
  borrar guardar apagar prender agarrar arreglar reparar cortar pelar mezclar echar picar rallar asar untar hornear aliñar congelar planchar ordenar tirar separar reutilizar cuidar respetar participar organizar colaborar apoyar luchar funcionar acabar durar tardar faltar sobrar bastar alquilar rentar mudar
  crear imaginar considerar opinar lograr repasar subrayar memorizar matricular dudar molestar preocupar importar interesar alegrar enfadar emocionar asustar agobiar estresar concentrar desear aconsejar avisar acompañar escapar utilizar brillar soplar respirar saltar lanzar empujar levantar bañar cepillar afeitar relajar
  cansar casar enamorar llorar besar abrazar tratar resultar transformar aumentar desarrollar firmar votar apuntar trasladar salvar rescatar pescar patinar entrenar empatar equivocar solucionar expresar analizar comparar comentar criticar informar investigar observar señalar indicar notar anotar copiar colocar pegar
  acostumbrar adaptar adelantar admirar afectar afirmar aguantar alcanzar animar anunciar apreciar aprovechar aplicar asegurar avanzar bromear callar calcular calmar causar combinar comunicar conectar conservar consultar contaminar controlar cultivar dedicar disfrutar diseñar educar eliminar empeorar emplear encargar
  engañar entregar enterar exagerar explorar fabricar fallar fijar formar fracasar frenar fumar golpear identificar ignorar iniciar inspirar instalar inventar juntar justificar juzgar lamentar llenar madrugar mandar matar modificar negociar obligar ocupar parar pasear pelear perdonar pisar planear procurar programar pronunciar
  protestar provocar quemar quitar rechazar reaccionar realizar reclamar reflejar reflexionar regresar rellenar renunciar representar retirar retrasar revisar robar rodear secar sumar superar suspirar tapar tolerar tranquilizar vigilar valorar amar jurar escalar traicionar quejar duchar encantar gustar añorar
  aclarar declarar operar generar recuperar acelerar alimentar abrigar curar adelgazar engordar malgastar desperdiciar talar concienciar contratar solicitar cobrar fundar donar discriminar integrar emigrar denunciar acusar arriesgar garantizar fomentar perjudicar dañar agotar arrancar acercar alejar sospechar abandonar hallar
  revelar ocultar portar comportar castigar regañar reconciliar envidiar nombrar significar pesar ubicar acosar explotar
  esquiar/í confiar/í variar/í guiar/í criar/í vaciar/í enfriar/í fotografiar/í actuar/ú situar/ú evaluar/ú graduar/ú
  comenzar/ie recomendar/ie negar/ie regar/ie fregar/ie apretar/ie atravesar/ie sentar/ie confesar/ie merendar/ie temblar/ie tropezar/ie sembrar/ie gobernar/ie nevar/ie encerrar/ie manifestar/ie encender/ie defender/ie atender/ie extender/ie descender/ie ascender/ie
  sugerir/ie advertir/ie convertir/ie hervir/ie herir/ie referir/ie divertir/ie invertir/ie requerir/ie arrepentir/ie
  demostrar/ue comprobar/ue aprobar/ue almorzar/ue apostar/ue colgar/ue acordar/ue acostar/ue consolar/ue soltar/ue rogar/ue mover/ue promover/ue conmover/ue remover/ue morder/ue doler/ue llover/ue soler/ue resolver/ue/part=resuelto devolver/ue/part=devuelto envolver/ue/part=envuelto
  competir/i medir/i despedir/i impedir/i rendir/i vestir/i derretir/i conseguir/i/yo=consigo perseguir/i/yo=persigo corregir/i/yo=corrijo
  temer prometer esconder sorprender depender suspender barrer conceder proceder suceder pretender emprender ofender cometer poseer atrever
  ocurrir existir resistir insistir asistir consistir añadir batir debatir escurrir aburrir dimitir cubrir//part=cubierto descubrir//part=descubierto sufrir imprimir//part=impreso partir repartir confundir aplaudir interrumpir resumir consumir asumir definir dividir coincidir percibir
  describir//part=descrito inscribir//part=inscrito suscribir//part=suscrito admitir transmitir emitir
  coger//yo=cojo escoger//yo=escojo dirigir//yo=dirijo exigir//yo=exijo fingir//yo=finjo surgir//yo=surjo distinguir//yo=distingo convencer//yo=convenzo vencer//yo=venzo
  aparecer//yo=aparezco desaparecer//yo=desaparezco reconocer//yo=reconozco agradecer//yo=agradezco merecer//yo=merezco pertenecer//yo=pertenezco establecer//yo=establezco apetecer//yo=apetezco obedecer//yo=obedezco permanecer//yo=permanezco envejecer//yo=envejezco favorecer//yo=favorezco enriquecer//yo=enriquezco amanecer//yo=amanezco
  reducir//yo=reduzco,pret=reduj producir//yo=produzco,pret=produj introducir//yo=introduzco,pret=introduj
  suponer//yo=supongo,pret=supus,fut=supondr,tu=supón,part=supuesto proponer//yo=propongo,pret=propus,fut=propondr,tu=propón,part=propuesto exponer//yo=expongo,pret=expus,fut=expondr,tu=expón,part=expuesto oponer//yo=opongo,pret=opus,fut=opondr,tu=opón,part=opuesto componer//yo=compongo,pret=compus,fut=compondr,tu=compón,part=compuesto
  mantener/ie/yo=mantengo,pret=mantuv,fut=mantendr,tu=mantén obtener/ie/yo=obtengo,pret=obtuv,fut=obtendr,tu=obtén detener/ie/yo=detengo,pret=detuv,fut=detendr,tu=detén sostener/ie/yo=sostengo,pret=sostuv,fut=sostendr,tu=sostén contener/ie/yo=contengo,pret=contuv,fut=contendr,tu=contén
  convenir/ie/yo=convengo,pret=convin,fut=convendr,tu=convén intervenir/ie/yo=intervengo,pret=intervin,fut=intervendr,tu=intervén prevenir/ie/yo=prevengo,pret=previn,fut=prevendr,tu=prevén provenir/ie/yo=provengo,pret=provin,fut=provendr,tu=provén
  atraer//yo=atraigo,pret=atraj,part=atraído distraer//yo=distraigo,pret=distraj,part=distraído caber//yo=quepo,pret=cup,fut=cabr
  construir/y destruir/y incluir/y concluir/y huir/y contribuir/y sustituir/y distribuir/y disminuir/y influir/y`;
const SOLID = {
  reír: { pres: 'río ríes ríe reímos reís ríen', pret: 'reí reíste rio reímos reísteis rieron', sub: 'ría rías ría riamos riáis rían', fut: 'reir', part: 'reído' }, sonreír: { pres: 'sonrío sonríes sonríe sonreímos sonreís sonríen', pret: 'sonreí sonreíste sonrió sonreímos sonreísteis sonrieron', sub: 'sonría sonrías sonría sonriamos sonriáis sonrían', fut: 'sonreir', part: 'sonreído' },
  freír: { pres: 'frío fríes fríe freímos freís fríen', pret: 'freí freíste frio freímos freísteis frieron', sub: 'fría frías fría friamos friáis frían', fut: 'freir', part: 'frito' }, oler: { pres: 'huelo hueles huele olemos oléis huelen', sub: 'huela huelas huela olamos oláis huelan' },
  cocer: { pres: 'cuezo cueces cuece cocemos cocéis cuecen', sub: 'cueza cuezas cueza cozamos cozáis cuezan' }, torcer: { pres: 'tuerzo tuerces tuerce torcemos torcéis tuercen', sub: 'tuerza tuerzas tuerza torzamos torzáis tuerzan' },
  prohibir: { pres: 'prohíbo prohíbes prohíbe prohibimos prohibís prohíben', sub: 'prohíba prohíbas prohíba prohibamos prohibáis prohíban' }, reunir: { pres: 'reúno reúnes reúne reunimos reunís reúnen', sub: 'reúna reúnas reúna reunamos reunáis reúnan' },
};
const six = (stem, ends) => ends.split(' ').map((e) => stem + e).join(' ');
function pattern(inf, k) {
  if (k === 'y') { const u = inf.slice(0, -2); return { pres: six(u, 'yo yes ye imos ís yen'), sub: six(u, 'ya yas ya yamos yáis yan'), pret: six(u, 'í iste yó imos isteis yeron') }; }
  const flat = { ú: 'u', í: 'i' }[k]; if (!flat) return { ch: k }; const s = inf.slice(0, -3);
  return { pres: six(s, `${k}o ${k}as ${k}a ${flat}amos ${flat}áis ${k}an`), sub: six(s, `${k}e ${k}es ${k}e ${flat}emos ${flat}éis ${k}en`) };
}
export const MORE = Object.fromEntries([
  ...ALSO.split(/\s+/).map((x) => { const [inf, ch = '', more = ''] = x.split('/'); return [inf, { inf, base: inf, ch: '', ...pattern(inf, ch), ...Object.fromEntries(more.split(',').filter(Boolean).map((y) => y.split('='))) }]; }),
  ...Object.entries(SOLID).map(([inf, x]) => [inf, { inf, base: inf, ch: '', ...x }]),
]);

/* ---------- Words that only look like verbs ---------- */
const set = (s) => new Set(s.trim().split(/\s+/));
// Little words and adjectives. They're verbs only after "yo", "me", "no" and so on: "no como carne", "me molesta".
const LITTLE = set('para como sobre entre nada cada una casa casas cosa cosas vale adelante junto salvo');
const ADJECTIVE = set(`limpio limpia limpias corto corta cortas entero entera enteras fijo fija fijas junta juntas lleno llena llenas frío fría frías vacío vacía vacías alegre alegres caliente calientes despierto despierta despiertos duro dura duras mejores presente presentes firme firmes vivo viva vivas seco seca secas
  bajo baja bajas molesto molesta molestas oculto oculta ocultas suelto suelta sueltas doble dobles agobio`);
// Nouns that are spelled like a verb form: "la cocina", but "mi padre cocina muy bien".
const LOOKS = set(`abrazo beso baño dibujo arreglo desarrollo aumento pago juego cambio gasto grito regreso retraso robo saludo sueño sueños trabajo trato uso viaje viajes vuelo apoyo descanso desayuno almuerzo cena cenas merienda meriendas comida anuncio comienzo encuentro fracaso inicio intento invento logro paro paseo recuerdo reflejo respeto salto suspiro tiro tiros
  canto cuento cuenta cuentas fallo freno mando acuerdo camino ahorro compra compras visita visitas ayuda regalo cepillo pelo repaso deseo aviso voto traslado rescate patines señales soluciones calle calles calma consulta consultas controles cultivo diseño empleo encargo engaño negocio pelea peleas piso programa programas protesta protestas rechazo reacciones reflexiones
  renuncia sobra sobras sobres suelo suelos tapa tapas valores quejas queja gusto gobierno resumen consumo reparto cocina cocinas río cría crías guía guías fotografía fotografías bailes baile cierre cierres toque toques saque saques pares coma comas cometa cometas contrato daño denuncia denuncias acerca sospecha sospechas envidia nombre nombres peso debate debates manifiesto
  emociones funciones marca lado día tía tías vía punto parte partes tarde tardes monte montes corte cortes cruce cruces nieve informe informes importe importes avance avances alcance empate empates apunte apuntes mate barra barras tema temas vista vistas cura curas forma formas firma firmas nota notas copia copias causa causas duda dudas falta faltas lucha luchas reserva reservas
  mezcla mezclas entrega entregas pesca ducha duchas plancha planchas caso casos escala escalas pinta meta metas prueba pruebas muestra muestras planta plantas paso pasos pase pases pasa ama explora entrada cobro pregunta preguntas sal vino traje`);
// A noun doesn't usually stand straight before one of these, so "juego al fútbol" and "trabajo en casa" are verbs.
const FOLLOW = set('al a en con el la los las un una unos unas mi mis tu tus su sus muy mucho mucha muchos muchas bien mal todo toda todos todas que por hasta desde cuando cerca lejos aquí allí hoy mañana siempre');
const AMOUNT = set('más menos mucho poco tanto demasiado algún ningún dos tres cuatro cinco seis hay hacer');
// These end like a tense and aren't verbs at all.
const NEVER = set(`días todavía policía policías alegría alegrías compañía compañías mayoría minoría garantía garantías energía energías café té qué porqué bebé comité puré chalé carné paté cliché además atrás detrás jamás mamá papá quizá quizás allá acá allí aquí ahí así aún según triste chiste contraste
  primos últimos próximos mínimos máximos íntimos maría lucía sofía josé andalucía mediodía sílaba sílabas guayaba cualquiera siquiera quienquiera fiera fieras secretaría comisaría simpatía fantasía poesía poesías ironía melodía melodías cortesía sequía sandía valentía tranvía sombría tardía tardías lejanía cercanía`);
const LEARNED = /(?:logía|nomía|grafía|arquía|gogía|metría|patía|sofía)s?$/u;
const PRONOUN = set('yo tú él ella usted nosotros nosotras vosotros vosotras ellos ellas ustedes me te se nos os le les lo no ya que quien cuando cuanto aunque donde siempre nunca también');
const CLOSE = set('yo me te se nos os lo no');
// A noun follows these, never a verb. After "la, los, las" it can be either ("la veía"), so those only settle words we don't know.
const NOUN = set('el un una unos unas mi mis tu tus su sus este esta estos estas ese esa esos esas aquel aquella cada del al otro otra otros otras nuestro nuestra nuestros nuestras mucho mucha muchos muchas primer primera primero gran buen buena de en con por para a sin sobre desde hacia');
const ARTICLE = set('la las los hasta entre');

/* ---------- Tenses made of two words, and endings for verbs we don't know ---------- */
const PART = '(?:\\p{L}*(?:ado|ido|ído|puesto|vuelto|hecho|dicho|visto|scrito|cubierto|abierto)|muerto|roto|resuelto|impreso|frito)';
const re = (x) => new RegExp(`(?<!\\p{L})${x}(?!\\p{L})`, 'giu'); const HAVE = (x) => re(`(?:${x}) (?:ya |siempre |nunca )?${PART}`);
const LONG = { near: re('(?:voy|vas|va|vamos|vais|van) a \\p{L}+[aeií]r(?:me|te|se|nos|os|le|les)?(?:lo|la|los|las)?'), perf: HAVE('he|has|ha|hemos|habéis|han'), plup: HAVE('había|habías|habíamos|habíais|habían'), cperf: HAVE('habría|habrías|habríamos|habríais|habrían'), psub: HAVE('hubiera|hubieras|hubiéramos|hubierais|hubieran|hubiese|hubieses|hubiésemos|hubieseis|hubiesen') };
const ENDINGS = [['cond', /[aei]r(ía|ías|íamos|íais|ían)$/], ['fut', /[aei]r(é|ás|á|emos|éis|án)$/], ['isub', /(iera|ieras|iéramos|ieran|áramos|iese|iesen|iésemos)$/], ['pret', /(é|aste|ó|aron|ió|ieron|imos)$/], ['imp', /(aba|abas|ábamos|aban|ía|ías|íamos|ían)$/]];
const ODD = { rió: 'pret', frió: 'pret', gustó: 'pret', hubo: 'pret', había: 'imp', habrá: 'fut', habría: 'cond', hay: 'pres', haya: 'sub', hayas: 'sub', hayamos: 'sub', hayan: 'sub', hubiera: 'isub', hubieran: 'isub', hubiese: 'isub' };
const PAST = re('(?:ayer|anoche|anteayer|pasad[oa]s?|últim[oa]s?|de pronto|por fin|al final|una vez|el otro día|en (?:19|20)\\d\\d|hace (?:un|una|dos|tres|unos|unas|muchos?|pocos?|algunos) \\p{L}+|aquel(?:la)?|de repente|entonces)');
// The subjunctive hangs on one of these. "No" and "si" aren't here: "no corras" is a command, and "si" never takes the present subjunctive.
const CUE = re('(?:que|cuando|cuanto|ojalá|quizás?|tal vez|acaso|probablemente|posiblemente|aunque|donde|como|mientras|hasta|quien(?:es)?|cual(?:es)?|quién|cómo|dónde)');

/* ---------- Commands ---------- */
// They could be commands, but at the start of a sentence they hardly ever are.
const IDLE = set('está para entre sobre nada tarde doble parte falta importa viste resulta ocurre sucede existe tema cura depende dura cabe merece tarda afirma admite vale como cada casa coma junta suele significa');
// "Sé" is also "I know", so it's a command only before words like these.
const BE = /^\s+(?:tú|más|siempre|amable|buen[oa]?|feliz|puntual|paciente|sincer[oa]|honest[oa]|fuerte|valiente|breve|clar[oa]|concret[oa]|educad[oa]|creativ[oa]|prudente|positiv[oa]|respetuos[oa]|original|realista|constante)(?!\p{L})/u;
const starts = (words) => new RegExp(`(?:^|[.!?¡:;,\\n«“"(—])\\s*(?:(?:${words})\\s+)*$`, 'u'); const OPENS = starts('y|e|o|pero|luego|después|primero|entonces|ahora|también|por favor|bueno|pues|así que|mejor'); const ORDERS = starts('y|luego|después|primero|entonces|ahora|por favor|así que');
const JOINS = /(?<!\p{L})(?:y|e|luego|después|entonces|por favor)\s+$/u;
const PRON = '(?:me|te|se|nos|os|lo|la|los|las|le|les)';

let book; let orders; let third;
function open() {
  if (book) return; book = new Map(Object.entries(ODD).map(([w, t]) => [w, new Set([t])])); orders = new Set(['vámonos']); third = new Set();
  for (const v of [...Object.values(VERBS), ...Object.values(MORE)]) {
    if (v.inf === 'haber') continue; for (const t of ['pres', 'pret', 'imp', 'fut', 'cond', 'sub', 'isub']) for (const f of conjugate(v, t)) { if (!book.has(f)) book.set(f, new Set()); book.get(f).add(t); }
    for (const f of conjugate(v, 'cmd')) if (f) orders.add(f); third.add(conjugate(v, 'pres')[2]);
  }
}
/** The verb inside "dímelo", "siéntate" or "poneos", or the word itself. */
function order(w) {
  if (orders.has(w)) return true; const flat = w.normalize('NFD').replace(/\u0301/g, '').normalize('NFC'); const once = flat.replace(new RegExp(`${PRON}$`, 'u'), ''); const twice = once.replace(new RegExp(`${PRON}$`, 'u'), '');
  return (once !== flat && orders.has(once)) || (twice !== once && orders.has(twice)) || (/[aei]os$/.test(flat) && orders.has(`${flat.slice(0, -2)}d`));
}
const some = (lead, f) => lead.split(/[^\p{L}]+/u).some(f); const plainVerb = (x) => third.has(x) && !LOOKS.has(x) && !LITTLE.has(x) && !ADJECTIVE.has(x);
// "Creer" and "sentir" are far more common than "crear" and "sentar", which share these forms.
const FEEL = set('creo crees cree creemos creéis creen siente sientes sienten');
/** Is this word a noun or an adjective here, though it's spelled like a verb? */
function onlyLooks(w, prev, next) {
  if (LITTLE.has(w)) return !CLOSE.has(prev); if (ADJECTIVE.has(w)) return !PRONOUN.has(prev); if (!LOOKS.has(w) || PRONOUN.has(prev)) return false;
  return !FOLLOW.has(next) || ARTICLE.has(prev) || AMOUNT.has(prev) || (book.has(prev) && !LOOKS.has(prev)) || /[aeií]r$/.test(prev);
}
/** Which tenses a text seems to use, each with the words that show it. */
export function findTenses(text) {
  open(); const out = {}; const low = text.toLowerCase(); let rest = low; const either = []; let ordered = -1;
  const add = (t, w) => { const l = out[t] ||= []; if (!l.includes(w)) l.push(w); };
  for (const [t, r] of Object.entries(LONG)) rest = rest.replace(r, (m) => { add(t, m); return '#'.repeat(m.length); });
  const words = [...rest.matchAll(/\p{L}+/gu)].map((m) => ({ w: m[0], at: m.index, end: m.index + m[0].length })); const beside = (a, b) => (a && b && /^ +$/.test(rest.slice(a.end, b.at)));
  words.forEach((word, i) => {
    const { w, at, end } = word; const prev = beside(words[i - 1], word) ? words[i - 1].w : ''; const next = beside(word, words[i + 1]) ? words[i + 1].w : ''; const got = book.get(w);
    const from = Math.max(...['.', '!', '?', '¡', '¿', ';', ':', '\n'].map((c) => low.lastIndexOf(c, at - 1))) + 1; const lead = low.slice(from, at); const before = low.slice(0, at); // the sentence so far, and everything so far
    const no = new RegExp(`(?<!\\p{L})no (?:${PRON} ){0,2}$`, 'u').exec(lead); const polite = got?.has('sub') && !got.has('pres'); const opens = OPENS.test(before);

    // Commands open a sentence or a clause, or follow "no".
    if (no && polite) { if (!/(?<!\p{L})(?:que|aunque|quizás?|ojalá|tal vez|quien|donde|como)(?!\p{L})/u.test(lead)) { add('cmd', low.slice(from + no.index, end)); ordered = from; return; } }
    else if (((polite ? opens : ORDERS.test(before)) || (JOINS.test(lead) && (ordered === from || (!polite && !some(lead, plainVerb))))) && !IDLE.has(w) && order(w) && !(w === 'sé' && !BE.test(low.slice(end))) && !(LOOKS.has(w) && ['de', 'para'].includes(next))) {
      const someone = some(lead, plainVerb) && !/(?<!\p{L})(?:te|tú|ti|tu|tus|si|cuando|cuanto|para)(?!\p{L})/u.test(lead); // "Mi hermano vive en Lima, trabaja en un banco": that's telling, not ordering
      if (polite ? !/(?<!\p{L})que(?!\p{L})/u.test(lead) : ordered === from || !someone) { add('cmd', w); ordered = from; if (polite) return; }
    }

    if (NOUN.has(prev) || NEVER.has(w) || LEARNED.test(w) || (w === 'era' && prev === 'la')) return;
    if (w === 'fuera' || w === 'fueras') { if (/(?<!\p{L})(?:si|que|ojalá|aunque|cuando|quien|donde)(?!\p{L})/u.test(lead) && (['si', 'que', 'lo', 'no', 'se'].includes(prev) || (next && next !== 'de'))) add('isub', w); return; }
    if (w === 'viste') { add(prev === 'se' ? 'pres' : 'pret', w); return; }
    if (got) {
      const cued = lead.search(CUE) >= 0; if (onlyLooks(w, prev, next)) return;
      if (got.has('pres') && got.has('pret')) { either.push(w); return; }
      for (const t of got) if (t !== 'sub' || (!FEEL.has(w) && (got.has('pres') ? prev !== 'cómo' && /(?<!\p{L})(?:que|cuando|ojalá|quizás?|aunque)(?!\p{L})/u.test(lead) : cued || (!opens && !no && !LOOKS.has(w) && !ADJECTIVE.has(w))))) add(t, w);
      return;
    }
    // A verb we don't know: go by its ending. A capital in the middle of a sentence is a name, and most words in "-ería" are shops.
    const name = /\p{Lu}/u.test(text[at]) && !/(^|[.!?¡¿:\n«"“])\s*$/u.test(text.slice(0, at)); if (w.length < 4 || LITTLE.has(w) || ARTICLE.has(prev) || name || /(?<!ec)erías?$/u.test(w)) return;
    const hit = ENDINGS.find(([, r]) => r.test(w)); if (hit) add(hit[0], w);
  });
  // "Hablamos" is "we speak" and "we spoke". It counts as the past only when something else in the text is.
  for (const w of either) { add('pres', w); if (out.pret?.length || low.search(PAST) >= 0) add('pret', w); }
  return out;
}
