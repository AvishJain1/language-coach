// Tense drills: spot the tense, choose the right one, conjugate, and move a sentence to another time. Every answer comes with a reason. Pure logic, no DOM.
import { VERBS, TENSES, WHO, forms, form, participle } from './verbs.js';
import { plain, bare, shuffle } from './coach.js';

export const MODES = { spot: ['Spot it', 'Which tense is the marked verb in?'], ctx: ['Choose it', 'Which form fits the sentence?'], conj: ['Build it', 'Put a verb in the tense and person asked for.'], turn: ['Move it', 'Take a sentence to another time.'], mix: ['A bit of each', 'All four, shuffled.'] };
/** The tenses worth drilling at each level. */
const A1 = ['pres', 'near']; const A2 = [...A1, 'perf', 'pret', 'imp', 'cmd']; const B1 = [...A2, 'plup', 'fut', 'cond', 'sub']; const B2 = [...B1, 'isub', 'cperf', 'psub'];
export const SETS = { a1: A1, a2: A2, b1: B1, b2: B2, c1: B2, c2: B2 };
export const PEOPLE = ['yo', 'tú', 'él, ella', 'nosotros', 'vosotros', 'ellos, ellas'];
export const ORDERED = ['', 'tú', 'usted', 'nosotros', 'vosotros', 'ustedes'];
/** Words that often travel with a tense. */
export const CLUES = { pres: 'ahora, hoy, siempre, todos los días, normalmente', near: 'esta tarde, mañana, el sábado que viene', perf: 'ya, todavía no, alguna vez, nunca, esta semana', pret: 'ayer, anoche, el año pasado, en 2019, de repente', imp: 'antes, de pequeño, siempre, mientras, todos los veranos', plup: 'ya, cuando llegué, hasta aquel día', fut: 'mañana, el año que viene, algún día, dentro de', cond: 'en tu lugar, si pudiera, dijo que', cmd: 'por favor, or an exclamation mark', sub: 'quiero que, espero que, no creo que, para que, ojalá', isub: 'si, como si, quería que, ojalá', cperf: 'en tu lugar, si lo hubiera sabido', psub: 'si, ojalá, como si, about a past that didn\'t happen' };

/* ---------- Sentences ---------- */
// tense | sentence with the [verb] marked | why
const SPOT = `
pres | Mi hermana [trabaja] en un hospital. | It's true now, and -a is the ella ending of an -ar verb in the present.
pres | Todos los días [desayuno] a las siete. | “Todos los días” makes it a habit, and -o is yo in the present.
pres | ¿[Quieres] un poco de agua? | It's about right now. In the present, the e of “querer” turns into ie.
pres | Los gatos [duermen] mucho. | It's true in general. In the present, the o of “dormir” turns into ue.
pres | No [sé] la respuesta. | “Sé” is “saber” with yo, in the present.
pres | [Salgo] de casa a las ocho. | “Salgo” has the g that some verbs take with yo in the present.
pres | Me [gustan] las películas antiguas. | It says what you like in general. “Gustan” is the present for more than one thing.
near | [Voy a llamar] a mi abuela. | “Voy”, then “a”, then an infinitive: something you're going to do.
near | Esta tarde [vamos a jugar] al baloncesto. | “Vamos a” and an infinitive. Nobody is travelling: it's a plan.
near | ¿[Vas a venir] a la fiesta? | “Vas a” and an infinitive asks about a plan.
near | Mis tíos [van a comprar] un coche. | “Van a” and an infinitive: they haven't bought it yet.
near | Creo que [va a llover]. | “Va a” and an infinitive, for something you can see coming.
near | No [van a terminar] a tiempo. | “Van a” and an infinitive. “No” goes in front of it all.
perf | Esta mañana [he visto] un zorro. | “He” and a participle. For this speaker, the morning still belongs to today.
perf | ¿[Has estado] alguna vez en Perú? | “Has” and a participle ask about any time up to now.
perf | Todavía no [hemos comido]. | “Hemos” and a participle. “Todavía no” reaches up to this moment.
perf | Mis padres ya [han llegado]. | “Han” and a participle: it's done, and it matters now.
perf | Nunca [ha probado] el mango. | “Ha” and a participle: not once, up to now.
perf | [Han abierto] una tienda nueva en mi calle. | “Han” and “abierto”, the irregular participle of “abrir”.
pret | Ayer [comí] con mis primos. | “Ayer” is over, and -í is yo in the preterite.
pret | El tren [llegó] a las nueve. | One finished moment. The stressed -ó marks the preterite.
pret | Anoche [vimos] una película. | “Anoche” is over. “Vimos” is the preterite of “ver”.
pret | En 2019 [viajaron] a Chile. | A date in the past, and -aron is ellos in the preterite.
pret | ¿Qué [hiciste] el sábado? | It asks about a finished day. “Hic-” is the preterite stem of “hacer”.
pret | De repente, alguien [gritó] mi nombre. | “De repente” brings in one event that moves the story on.
pret | La semana pasada [fui] al dentista. | “La semana pasada” is over. “Fui” is the preterite of “ir”, and of “ser” too.
imp | De pequeño [jugaba] en la calle. | It used to happen: -aba is the imperfect of -ar verbs.
imp | Mi abuela siempre [hacía] pan los domingos. | It happened again and again, with no end in sight: imperfect.
imp | [Eran] las seis y todo estaba en silencio. | The time in a story is part of the scene, so it's always imperfect.
imp | Mientras yo [leía], mi hermano cantaba. | Two things going on side by side: imperfect.
imp | Antes [vivíamos] cerca del mar. | “Antes” says how things used to be: imperfect.
imp | [Llovía] cuando salimos. | It was already going on when something else happened: imperfect.
plup | Cuando llegué, la película ya [había empezado]. | “Había” and a participle: it started before you arrived.
plup | Nunca [habíamos visto] tanta nieve. | “Habíamos” and a participle: not once before that moment in the past.
plup | Me dijo que [había perdido] las llaves. | The keys were lost before the conversation, so it's one step further back.
plup | No tenía hambre porque ya [había cenado]. | Dinner came first, and not being hungry came after.
plup | [Habían cerrado] la puerta antes de salir. | “Habían” and a participle: the door came before leaving.
plup | El libro que me [habías recomendado] era buenísimo. | You recommended it before I read it.
fut | Mañana [hablaré] con la profesora. | The whole infinitive and -é: the future.
fut | El próximo año [viviremos] en otra ciudad. | The whole infinitive and -emos: the future.
fut | ¿[Vendrás] a mi cumpleaños? | “Venir” shortens to “vendr-” in the future.
fut | Algún día los coches [volarán]. | The whole infinitive and -án: the future.
fut | ¿Qué hora [será]? | It's the future, but here it's a guess about now: I wonder what time it is.
fut | Si estudias, [aprobarás] el examen. | “Si” and the present, then the future for the result.
cond | Yo en tu lugar [hablaría] con ella. | The whole infinitive and -ía: what I would do.
cond | Me [gustaría] aprender a tocar el piano. | A wish, said politely: conditional.
cond | ¿[Podrías] cerrar la ventana? | A polite request. “Poder” shortens to “podr-”.
cond | Con más dinero, [viajaríamos] por todo el mundo. | It isn't real, so it says what would happen.
cond | Dijo que [llamaría] por la noche. | A future, seen from a moment in the past.
cond | ¿Qué [harías] con un millón de euros? | An imagined situation. “Hacer” shortens to “har-”.
cmd | ¡[Cierra] la puerta, por favor! | You're telling a friend to do something. It looks like the ella form of the present.
cmd | No [comas] tan rápido. | After “no”, a command to a friend swaps its vowel: come, no comas.
cmd | [Haz] los deberes antes de cenar. | “Hacer” has a short command for a friend: “haz”.
cmd | Señora, [pase] por aquí. | A polite command to “usted”.
cmd | [Abran] los libros en la página diez. | A command to a group, “ustedes”.
cmd | [Escúchame] un momento. | A command to a friend, with “me” joined to the end.
sub | Espero que [tengas] un buen día. | A wish for someone else takes the subjunctive.
sub | No creo que [llueva] mañana. | A doubt takes the subjunctive.
sub | Cuando [llegues], llámame. | It hasn't happened yet, so “cuando” takes the subjunctive.
sub | Quiero que me [digas] la verdad. | One person wants another to do something: subjunctive.
sub | Ojalá [ganemos] el partido. | “Ojalá” always takes the subjunctive.
sub | Es importante que [duermas] ocho horas. | An opinion about what someone should do takes the subjunctive.
sub | Te lo explico para que lo [entiendas]. | “Para que” always takes the subjunctive.
isub | Si [tuviera] tiempo, aprendería japonés. | You don't have the time. “Si” and something unreal: imperfect subjunctive.
isub | Me pidió que la [ayudara]. | A request in the past: imperfect subjunctive.
isub | Ojalá [pudiera] volar. | A wish that can't come true: imperfect subjunctive.
isub | Querían que [fuéramos] con ellos. | A wish in the past, about other people: imperfect subjunctive.
isub | Si [viviéramos] en la costa, iríamos a la playa cada día. | You don't live there, so it's unreal: imperfect subjunctive.
isub | Habla como si lo [supiera] todo. | “Como si” compares with something untrue: imperfect subjunctive.
cperf | Yo no [habría dicho] nada. | “Habría” and a participle: what I would have done.
cperf | Sin tu ayuda, no lo [habríamos conseguido]. | “Habríamos” and a participle: it did work out, but only thanks to you.
cperf | Con un mapa no nos [habríamos perdido]. | “Habríamos” and a participle: we did get lost.
cperf | En tu lugar, me [habría enfadado]. | “Habría” and a participle, about something already over.
cperf | ¿Qué [habrías hecho] tú? | “Habrías” and a participle ask about an imagined past.
cperf | De haberlo sabido, [habrían llegado] antes. | “Habrían” and a participle: they didn't know, so they came later.
psub | Si me lo [hubieras dicho], te habría ayudado. | You didn't tell me. “Si” about a past that never happened.
psub | Ojalá [hubiera estudiado] más. | A regret: it's too late to change it.
psub | Si no [hubiera llovido], habríamos ido a la playa. | It did rain. “Si” imagines the opposite.
psub | Me sorprendió que ya se [hubieran ido]. | A feeling in the past about something that came before it.
psub | Si [hubiéramos salido] antes, no habríamos perdido el tren. | We left too late. “Si” imagines the opposite.
psub | Actuó como si no [hubiera pasado] nada. | “Como si” about something that did happen, before that moment.`;
// sentence with ___ | verb and person | the right tense (with >cmd when a negative command borrows the subjunctive) | wrong ones | why
const CTX = `
Ahora ___ en Madrid, pero antes vivía en Quito. | vivir yo | pres | pret imp cond | “Ahora” sets it against “antes”: it's true now, so present.
Ahora mismo no ___ hablar: estoy en clase. | poder yo | pres | pret imp fut | “Ahora mismo” is this very moment: present.
Mi padre ___ en un banco desde hace diez años. | trabajar ella | pres | pret fut cond | He still works there. With “desde hace”, Spanish uses the present where English says “has worked”.
¿Qué hora es? Mira, ___ las dos y cuarto. | ser ellos | pres | pret imp cond | You're reading the clock now: present.
Hoy es sábado, y los sábados siempre ___ paella. | comer nosotros | pres | fut imp cond | A habit that still goes on: present.
Esta noche ___ una película. Ya tenemos las entradas. | ver nosotros | near | pret imp cond | The plan is made and the tickets are bought: near future.
El sábado que viene ___ una fiesta en casa. | hacer nosotros | near | pret imp perf | “Que viene” is still to come: near future.
Mañana ___ pronto, porque el autobús sale a las siete. | levantarse yo | near | pret imp perf | “Mañana” is still to come. The small word matches yo: “me”.
Todavía no ___ los deberes. ¿Me ayudas? | hacer yo | perf | imp plup cond | “Todavía no” reaches up to now: present perfect.
¿___ alguna vez en avión? | viajar tú | perf | imp fut cond | “Alguna vez” means at any time up to now: present perfect.
Nunca ___ un elefante de verdad, pero me gustaría. | ver yo | perf | imp plup cond | Not once, up to now: present perfect. “Ver” makes “visto”.
Ya ___ ese libro tres veces, y hoy lo empiezo otra vez. | leer yo | perf | imp cond fut | Three times up to now, and not over yet: present perfect.
Ayer ___ a mi profesora en el supermercado. | ver yo | pret | imp pres fut | “Ayer”, and it happened once: preterite.
Mis abuelos se ___ en 1968. | conocer ellos | pret | imp perf fut | A date for a single event: preterite.
El año pasado ___ dos semanas en Bogotá. | estar nosotros | pret | imp fut pres | Two weeks from start to finish: preterite, even with “estar”.
Estaba en la ducha cuando alguien ___ a la puerta. | llamar ella | pret | imp pres fut | The shower was going on. The knock is what happened: preterite.
Primero cené y luego ___ a mi amigo. | llamar yo | pret | imp fut pres | One thing after another: preterite for each step.
¿Quién ___ la ventana anoche? | abrir ella | pret | imp fut pres | It happened once, last night: preterite.
Cuando era pequeño, ___ al parque todos los domingos. | ir yo | imp | pret pres fut | “Todos los domingos”, back then: a habit in the past, so imperfect.
___ las ocho cuando empezó la tormenta. | ser ellos | imp | pret pres fut | The time sets the scene: imperfect.
Mientras mi padre ___, nosotros poníamos la mesa. | cocinar ella | imp | pret pres fut | “Mientras” joins two things going on together: imperfect.
De niña, mi madre no ___ verduras. Ahora le encantan. | comer ella | imp | pret pres fut | How she used to be: imperfect.
En aquella época mis padres ___ sin móvil y nadie se perdía. | vivir ellos | imp | fut pres cond | “En aquella época” describes how life was: imperfect.
Cuando llegamos al cine, la película ya ___. | empezar ella | plup | perf fut cond | It started before we got there: one step further back, so pluperfect.
Hasta aquel día, nunca ___ en público. | cantar yo | plup | perf pres fut | It looks back from a day in the past: pluperfect.
No reconocí la calle, porque le ___ el nombre. | cambiar ellos | plup | perf fut cond | The change came before I went back: pluperfect.
Me contó que de joven ___ en un barco. | trabajar ella | plup | perf pres fut | The ship came long before the conversation: pluperfect.
Te ___ mañana, te lo prometo. | llamar yo | fut | pret imp cond | A promise about tomorrow: future.
Si sale el sol, ___ a la playa. | ir nosotros | fut | pret cond sub | “Si” and the present, for something that may well happen. The result goes in the future.
En el año 2100, los niños ___ otras cosas en el colegio. | aprender ellos | fut | pret imp perf | A prediction: future.
El mes que viene mi hermana ___ en una casa nueva. | vivir ella | fut | pret imp perf | “Que viene” is still to come: future.
No encuentro las llaves. ¿Dónde ___? | estar ellos | fut | sub pret isub | The future can be a guess about now: I wonder where they are.
Yo en tu lugar no ___ nada. | decir yo | cond | fut pret sub | “En tu lugar” imagines being you: conditional.
Si tuviera un perro, lo ___ Trueno. | llamar yo | cond | fut pres sub | There's no dog. An unreal “si” gives a conditional.
¿Me ___ ayudar, por favor? Es un momento. | poder tú | cond | sub pret plup | A polite request: conditional.
Dijo que ___ a las cinco, pero no vino. | venir ella | cond | fut sub perf | The future, seen from the past: “vendrá” becomes “vendría”.
Con alas, las vacas ___ el mundo de otra manera. | ver ellos | cond | fut pret perf | Cows have no wings, so it's what would happen.
___ la mesa, por favor, que vamos a comer. | poner tú | cmd | pret imp sub | You're asking a friend: a command. “Poner” has a short one, “pon”.
___ más despacio, que hay niños. | conducir tú | cmd | pret imp sub | A command to a friend looks like the ella form of the present.
Señor, ___ aquí su nombre, por favor. | escribir ella | cmd | pret pres imp | “Señor” is “usted”, and a command to “usted” swaps its vowel: “escriba”.
No ___ esa puerta: el perro duerme. | abrir tú | sub>cmd | cmd pres pret | After “no”, a command to a friend uses the subjunctive: “no abras”.
No ___ miedo, que no muerde. | tener tú | sub>cmd | cmd pres pret | After “no”, a command to a friend uses the subjunctive: “no tengas”.
Quiero que me ___ la verdad. | decir tú | sub | pres fut pret | I want, and you do it. Two people, so subjunctive.
Cuando ___ mayor, seré astronauta. | ser yo | sub | pres fut imp | It hasn't happened yet, so “cuando” takes the subjunctive.
No creo que ___ razón. | tener ellos | sub | pres fut pret | A doubt: subjunctive.
Te llamo para que no te ___. | olvidar tú | sub | pres fut cond | “Para que” always takes the subjunctive.
Es una pena que no ___ venir. | poder ellos | sub | pres fut pret | A feeling about what others can't do: subjunctive.
Ojalá ___ sol mañana. | hacer ella | sub | pres fut cond | “Ojalá” takes the subjunctive.
Si ___ rico, compraría una isla. | ser yo | isub | pres cond fut | You're not rich. “Si” and something unreal takes the imperfect subjunctive, never the conditional.
Mi madre quería que yo ___ médico. | ser yo | isub | sub pres cond | A wish in the past, so the subjunctive goes into the past too.
Me habló como si me ___ de toda la vida. | conocer ella | isub | pres sub cond | “Como si” compares with something untrue: imperfect subjunctive.
Nos pidieron que no ___ ruido. | hacer nosotros | isub | pres fut cond | A request in the past: imperfect subjunctive.
Si ___ más cerca, nos veríamos cada día. | vivir tú | isub | pres cond sub | You live far away. “Si” and something unreal takes the imperfect subjunctive.
Si me hubieras avisado, ___ antes. | llegar yo | cperf | perf fut plup | A result that never came: conditional perfect.
Con un poco de suerte, ___ el partido de ayer. | ganar nosotros | cperf | perf fut sub | We lost. This is what would have happened.
Sin el mapa de Luis, nos ___ en el bosque aquel día. | perder nosotros | cperf | perf fut sub | We had the map. This is what would have happened without it.
Si ___ el despertador, no habrías llegado tarde. | escuchar tú | psub | plup cperf perf | You didn't hear it. “Si” about an unreal past takes “hubiera” and a participle.
Si no ___ aquel tren, hoy no nos conoceríamos. | perder yo | psub | plup cperf perf | You did miss it. “Si” imagines the opposite.
Me miró como si ___ un fantasma. | ver ella | psub | plup cperf perf | No ghost was seen. “Como si” about something untrue, before that moment.
Ojalá ___ más fotos de aquel viaje. | sacar nosotros | psub | plup cperf perf | It's too late now: “ojalá” and the pluperfect subjunctive.`;
// a sentence with its [verb] | the same one moved, with ___ | verb, person and new tense | why
const TURN = `
Ayer [salió] a las ocho. | Hoy ___ a las ocho, como siempre. | salir ella pres | “Como siempre” makes it a habit: present.
De niña [tocaba] el piano. | Ahora ___ el piano en un grupo. | tocar ella pres | “Ahora” brings it to the present.
Antes [querían] un perro. | Ahora ___ un gato. | querer ellos pres | “Ahora” brings it to the present, and e turns into ie.
Ayer [comimos] paella. | Mañana ___ paella otra vez. | comer nosotros near | “Mañana” is still to come.
Siempre [llego] tarde. | Esta vez no ___ tarde. | llegar yo near | It's a promise about what comes next.
[Estudia] en la biblioteca todos los días. | Esta tarde ___ en la biblioteca. | estudiar ella near | “Esta tarde” is a plan.
No [como] nada por la mañana. | Todavía no ___ nada hoy. | comer yo perf | “Todavía no” reaches up to now.
¿[Ves] series en español? | ¿___ alguna vez una serie en español? | ver tú perf | “Alguna vez” asks about any time up to now.
Nunca [escriben] cartas. | Hasta ahora no ___ ninguna carta. | escribir ellos perf | “Hasta ahora” reaches up to now. “Escribir” makes “escrito”.
Hoy [como] en casa de Ana. | Ayer ___ en casa de Ana. | comer yo pret | “Ayer” is over: preterite.
Siempre [hago] la cena. | Anoche ___ la cena. | hacer yo pret | “Anoche” is over: preterite.
El autobús [llega] tarde. | El martes pasado el autobús ___ tarde. | llegar ella pret | “El martes pasado” is one finished time: preterite.
Mis primos [vienen] a vernos. | El verano pasado mis primos ___ a vernos. | venir ellos pret | “El verano pasado” is over: preterite.
¿Qué [pides] en el restaurante? | ¿Qué ___ anoche en el restaurante? | pedir tú pret | “Anoche” is over: preterite.
Ahora [vivimos] en la ciudad. | Antes ___ en la ciudad. | vivir nosotros imp | “Antes” says how things used to be: imperfect.
Mi tío [trabaja] por la noche. | Cuando yo era pequeño, mi tío ___ por la noche. | trabajar ella imp | It was his routine back then: imperfect.
[Vamos] a la piscina los sábados. | De niños, siempre ___ a la piscina los sábados. | ir nosotros imp | A habit in the past: imperfect.
[Es] muy tímida. | De pequeña ___ muy tímida. | ser ella imp | It describes how she was: imperfect.
El tren [sale] a las nueve. | Cuando llegué, a las diez, el tren ya ___. | salir ella plup | It left before you arrived: pluperfect.
Nunca [he visto] el mar. | Antes de aquel viaje, nunca ___ el mar. | ver yo plup | It looks back from a trip in the past: pluperfect.
Dice que [ha perdido] el móvil. | Dijo que ___ el móvil. | perder ella plup | “Dice” becomes “dijo”, so “ha perdido” moves one step back too.
Ahora no [tengo] tiempo. | La semana que viene ___ más tiempo. | tener yo fut | “Que viene” is still to come: future.
[Hicimos] una fiesta en casa. | El año que viene ___ una fiesta en casa. | hacer nosotros fut | “Que viene” is still to come: future.
Hoy [puedes] descansar. | Mañana ___ descansar. | poder tú fut | “Mañana” is still to come: future.
Nadie lo [sabe]. | Algún día todos lo ___. | saber ellos fut | “Algún día” looks far ahead: future.
Dice que [vendrá] mañana. | Dijo que ___ al día siguiente. | venir ella cond | When “dice” becomes “dijo”, the future becomes the conditional.
Si puedo, te [ayudaré]. | Si pudiera, te ___. | ayudar yo cond | “Si pudiera” is unreal, so the result is conditional.
Si tengo hambre, [como] fruta. | Yo en tu lugar ___ más fruta. | comer yo cond | “En tu lugar” imagines being you: conditional.
Quiero que [cierres] la ventana. | ___ la ventana, por favor. | cerrar tú cmd | Now you're saying it straight to a friend: a command.
Tienes que [decir] la verdad. | ¡___ la verdad! | decir tú cmd | “Decir” has a short command: “di”.
Señora, tiene que [esperar] aquí. | Señora, ___ aquí, por favor. | esperar ella cmd | A command to “usted” swaps the vowel.
¿Puedes [poner] la mesa? | ___ la mesa, por favor. | poner tú cmd | “Poner” has a short command: “pon”.
Sé que [tienes] razón. | No creo que ___ razón. | tener tú sub | From sure to unsure: subjunctive.
[Viene] mucha gente. | Espero que ___ mucha gente. | venir ella sub | It's a wish now: subjunctive.
Cuando [llego] a casa, ceno. | Cuando ___ a casa esta noche, cenaré. | llegar yo sub | It hasn't happened yet, so “cuando” takes the subjunctive.
Mi hermano [hace] deporte. | Quiero que mi hermano ___ más deporte. | hacer ella sub | I want, and he does it: subjunctive.
Quiero que [vengas]. | Quería que ___. | venir tú isub | When “quiero” moves to the past, the subjunctive goes with it.
Si [tengo] tiempo, iré. | Si ___ tiempo, iría. | tener yo isub | “Iría” shows that it's unreal, so “si” takes the imperfect subjunctive.
Me pide que lo [ayude]. | Me pidió que lo ___. | ayudar yo isub | The request moves to the past, and the subjunctive goes with it.
Espero que [puedan] dormir. | Esperaba que ___ dormir. | poder ellos isub | “Espero” moves to the past, and the subjunctive goes with it.
Con un mapa, [llegaríamos] bien. | Con un mapa, ayer ___ bien. | llegar nosotros cperf | “Ayer” is over, so it's what would have happened.
Yo no [haría] eso. | Yo no ___ eso aquel día. | hacer yo cperf | “Aquel día” is over, so it's what I would have done.
¿Qué [dirías] tú? | ¿Qué ___ tú aquel día? | decir tú cperf | “Aquel día” is over, so it's what you would have said.
Si [estudiaras] más, aprobarías. | Si ___ más, habrías aprobado. | estudiar tú psub | “Habrías aprobado” is over and unreal, so “si” takes the pluperfect subjunctive.
Si me [llamas], te abriré. | Si me ___, te habría abierto. | llamar tú psub | “Te habría abierto” is over and unreal, so “si” takes the pluperfect subjunctive.
Ojalá [venga] a la fiesta. | Ojalá ___ a la fiesta de ayer. | venir ella psub | Yesterday can't be changed: pluperfect subjunctive.`;

const rows = (t) => t.trim().split('\n').map((l) => l.split(' | ').map((x) => x.trim()));
const group = (list) => list.reduce((m, x) => { (m[x.tense] ||= []).push(x); return m; }, {});
export const BANK = {
  spot: group(rows(SPOT).map(([tense, q, why]) => ({ tense, q, why }))),
  ctx: group(rows(CTX).map(([q, verb, right, wrong, why]) => { const [inf, who] = verb.split(' '); const [use, tense = use] = right.split('>'); return { tense, use, q, inf, who: WHO.indexOf(who), wrong: wrong.split(' '), why }; })),
  turn: group(rows(TURN).map(([from, q, verb, why]) => { const [inf, who, tense] = verb.split(' '); return { tense, from, q, inf, who: WHO.indexOf(who), why }; })),
};
// Tenses that are easy to mix up, for the wrong choices when you spot one.
const LIKE = { pres: 'imp pret sub', near: 'pres fut perf', perf: 'plup pret near', pret: 'imp perf plup', imp: 'pret cond plup', plup: 'perf imp cperf', fut: 'cond near pres', cond: 'imp fut isub', cmd: 'pres pret fut', sub: 'pres fut isub', isub: 'sub cond imp', cperf: 'cond plup psub', psub: 'isub cperf plup' };

/* ---------- Conjugating ---------- */
const EASY = 'hablar estudiar trabajar comprar escuchar ayudar cocinar bailar buscar llegar jugar empezar cerrar pensar comer beber aprender leer volver vivir abrir escribir dormir pedir preferir salir poner hacer tener venir poder querer ver dar ser estar ir levantarse acostarse ducharse'.split(' ');
const ODD = ['haber', 'costar', 'parecer', 'deber'];
const HARD = Object.keys(VERBS).filter((v) => !ODD.includes(v));
const END = { pres: { a: '-o, -as, -a, -amos, -áis, -an', e: '-o, -es, -e, -emos, -éis, -en', i: '-o, -es, -e, -imos, -ís, -en' }, pret: { a: '-é, -aste, -ó, -amos, -asteis, -aron', e: '-í, -iste, -ió, -imos, -isteis, -ieron', i: '-í, -iste, -ió, -imos, -isteis, -ieron' }, imp: { a: '-aba, -abas, -aba, -ábamos, -abais, -aban', e: '-ía, -ías, -ía, -íamos, -íais, -ían', i: '-ía, -ías, -ía, -íamos, -íais, -ían' } };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
/** Why a verb form looks the way it does, in a sentence or two. */
export function whyForm(inf, tense, who) {
  const v = VERBS[inf]; const b = v.base; const kind = b.at(-2).replace('í', 'i'); const stem = b.slice(0, -2); const f = forms(inf, tense); const listed = typeof v[tense] === 'string' && v[tense].includes(' '); const all = f.filter(Boolean).join(', ');
  const sound = { car: 'c turns into qu', gar: 'g turns into gu', zar: 'z turns into c' }[b.slice(-3)]; const irregular = v.part ? ` “${cap(b)}” has an irregular one.` : ' It never changes here.';
  if (tense === 'near') return `A form of “ir”, then “a”, then the infinitive: “${f[who]}”.`;
  if (['perf', 'plup', 'cperf', 'psub'].includes(tense)) return `“${f[who].split(' ')[0]}”, then the participle “${participle(inf)}”.${irregular}`;
  if (tense === 'pres') {
    if (listed) return `“${cap(b)}” is irregular: ${all}.`; if (who === 0 && v.yo) return `“${cap(b)}” is irregular with yo: “${v.yo}”.`;
    if (v.ch) return [3, 4].includes(who) ? `The stem of “${b}” stays as it is with nosotros and vosotros, though it changes with everyone else.` : `The stem changes: ${{ ie: 'e turns into ie', ue: `${b === 'jugar' ? 'u' : 'o'} turns into ue`, i: 'e turns into i' }[v.ch]}. With nosotros and vosotros it doesn't.`;
    return `Regular. Verbs in -${kind}r take ${END.pres[kind]}.`;
  }
  if (tense === 'pret') {
    if (listed) return `“${cap(b)}” is irregular: ${all}.`; if (v.pret) return `“${cap(b)}” has its own stem, “${v.pret}-”, with -e, -iste, -o, -imos, -isteis, ${v.pret.endsWith('j') ? '-eron' : '-ieron'} and no accents.${b === 'hacer' && who === 2 ? ' Before o, the c becomes a z: “hizo”.' : ''}`;
    if (who === 0 && sound) return `Regular, but before -é ${sound} to keep its sound.`;
    if (/[aeo]$/.test(stem) && kind !== 'a') return [2, 5].includes(who) ? 'Between two vowels, the i of the ending turns into y.' : 'The i of the ending takes an accent after a vowel.';
    if (kind === 'i' && v.ch && [2, 5].includes(who)) return `With ella and ellos, ${v.ch === 'ue' ? 'o turns into u' : 'e turns into i'}.`;
    return `Regular. Verbs in -${kind}r take ${END.pret[kind]}.`;
  }
  if (tense === 'imp') return listed ? 'Only “ser”, “ir” and “ver” are irregular in the imperfect.' : `Regular. Verbs in -${kind}r take ${END.imp[kind]}.`;
  if (tense === 'fut' || tense === 'cond') { const ends = tense === 'fut' ? '-é, -ás, -á, -emos, -éis, -án' : '-ía, -ías, -ía, -íamos, -íais, -ían'; return v.fut ? `“${cap(b)}” shortens to “${v.fut}-”, then takes ${ends}.` : `Keep the whole infinitive and add ${ends}.`; }
  if (tense === 'sub') { if (listed) return `“${cap(b)}” is irregular: ${all}.`; if (v.sub) return `“${cap(b)}” has its own stem here: “${v.sub}-”.`; return `Take yo in the present, “${forms(inf, 'pres')[0]}”, drop the -o, and swap the vowel: verbs in -${kind}r take ${kind === 'a' ? 'e' : 'a'}.${sound ? ` Before e, ${sound}.` : ''}`; }
  if (tense === 'isub') return `Take ellos in the preterite, “${forms(inf, 'pret')[5]}”, drop -ron, and add ${['-ra', '-ras', '-ra', '-ramos', '-rais', '-ran'][who]}.${who === 3 ? ' It needs an accent.' : ''}`;
  if (who === 1) return v.tu ? `“${cap(b)}” has a short command for tú: “${v.tu}”.` : 'A command to tú looks like the ella form of the present.'; if (who === 4) return 'For vosotros, swap the -r of the infinitive for -d.';
  return `A command to ${ORDERED[who]} borrows the subjunctive.`;
}

/* ---------- Cards and rounds ---------- */
// A form that opens its sentence needs a capital.
const fit = (q, f) => (/^[¿¡]?___/.test(q) ? cap(f) : f);
/** Turns an id such as “ctx:pret:2” or “conj:hacer:pret:1” into a question. */
export function drillCard(id, within = null) {
  const [mode, a, b, c] = id.split(':');
  if (mode === 'conj') { if (!VERBS[a] || !TENSES[b] || !forms(a, b)[c]) return null; return { id, kind: 'gap', mode, tense: b, inf: a, who: +c, verb: a, en: `to ${VERBS[a].en}`, person: (b === 'cmd' ? ORDERED : PEOPLE)[c], answer: form(a, b, +c), why: whyForm(a, b, +c) }; }
  const x = BANK[mode]?.[a]?.[b]; if (!x) return null;
  if (mode === 'spot') { const like = LIKE[a].split(' '); const near = within ? like.filter((t) => within.includes(t)) : like; const extra = within ? within.filter((t) => t !== a && !near.includes(t)) : []; return { id, kind: 'pick', mode, tense: a, q: x.q, why: x.why, opts: [a, ...[...near, ...extra, ...like.filter((t) => !near.includes(t) && !extra.includes(t))].slice(0, 3)].map((t) => TENSES[t][0]) }; }
  if (mode === 'ctx') { const right = form(x.inf, x.use, x.who); return { id, kind: 'pick', mode, tense: a, q: x.q, why: x.why, inf: x.inf, opts: [right, ...new Set(x.wrong.map((t) => form(x.inf, t, x.who)).filter((f) => f !== right))].map((f) => fit(x.q, f)) }; }
  return { id, kind: 'gap', mode, tense: a, from: x.from, q: x.q, inf: x.inf, who: x.who, en: `to ${VERBS[x.inf].en}`, answer: fit(x.q, form(x.inf, a, x.who)), why: x.why };
}
/** Marks a typed verb form. A missing accent is forgiven unless it makes another form of the verb. */
export function markForm(typed, card) {
  const said = plain(typed).replace(/^(yo|tú|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes) /, ''); if (!said) return { right: false, note: '' };
  const ok = [card.answer, ...(['isub', 'psub'].includes(card.tense) ? [card.answer.replace(/r(a|as|amos|ais|an)(?= |$)/, (m, e) => `s${{ a: 'e', as: 'es', amos: 'emos', ais: 'eis', an: 'en' }[e]}`)] : [])]; const full = card.q ? ok.map((f) => card.q.replace('___', f)) : [];
  if ([...ok, ...full].some((x) => plain(x) === said)) return { right: true, note: '' };
  if (![...ok, ...full].some((x) => bare(x) === bare(said))) return { right: false, note: '' };
  const bareVerb = said.replace(/^(me|te|se|nos|os) /, ''); const other = Object.keys(TENSES).flatMap((t) => forms(card.inf, t).map((f, i) => ({ t, i, f }))).find((x) => x.f === bareVerb);
  return other ? { right: false, note: `“${bareVerb}” without the accent is the ${TENSES[other.t][0].toLowerCase()} with ${PEOPLE[other.i].split(',')[0]}.` } : { right: true, note: 'accent' };
}
const share = (st) => (st && st[1] >= 3 ? st[0] / st[1] : 0.5);
/** The ids for one round. Tenses you get wrong more often come up more often. */
export function round({ mode = 'mix', tenses, n = 10, vosotros = true, hard = false, stats = {}, rnd = Math.random }) {
  const out = []; const pool = hard ? HARD : EASY; const kinds = mode === 'mix' ? ['spot', 'ctx', 'conj', 'turn'] : [mode];
  const pick = (list) => { let r = rnd() * list.reduce((x, t) => x + 1.6 - share(stats[t]), 0); return list.find((t) => { r -= 1.6 - share(stats[t]); return r <= 0; }) || list.at(-1); };
  for (let k = 0; out.length < n && k < n * 12; k++) {
    const m = kinds[out.length % kinds.length]; const tense = pick(tenses); let id;
    if (m === 'conj') { const who = tense === 'cmd' ? shuffle(vosotros ? [1, 2, 4, 5] : [1, 2, 5], rnd)[0] : shuffle(vosotros ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5], rnd)[0]; const list = pool.filter((v) => tense !== 'cmd' || !VERBS[v].me); id = `conj:${list[Math.floor(rnd() * list.length)]}:${tense}:${who}`; }
    else { const all = (BANK[m][tense] || []).map((_, i) => `${m}:${tense}:${i}`).filter((x) => !out.includes(x)); if (!all.length) continue; id = all[Math.floor(rnd() * all.length)]; }
    if (!out.includes(id) && !out.some((x) => x.startsWith('conj') && x.split(':')[1] === id.split(':')[1] && m === 'conj')) out.push(id);
  }
  return out;
}
/** Keeps a running score for each tense. Old answers fade, so it shows how you're doing now. */
export function tally(s, tense, right) { const t = (s.tense ||= {})[tense] ||= [0, 0]; if (t[1] >= 40) { t[0] = Math.round(t[0] / 2); t[1] = 20; } t[1] += 1; if (right) t[0] += 1; return t; }
/** The tense that needs work most, once there are enough answers to tell. */
export const weakest = (s, set) => set.filter((t) => s.tense?.[t]?.[1] >= 5 && share(s.tense[t]) < 0.8).sort((a, b) => share(s.tense[a]) - share(s.tense[b]))[0] || null;
