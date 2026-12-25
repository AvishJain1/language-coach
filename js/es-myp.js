// A practice track for MYP Language Acquisition, phases 1 to 6. Every text, question and rubric here is original, and nothing in it comes from the IB. The format is explained in format.js.
import { parse } from './format.js';
const EXTRA = { p1: ['A1', 'pres near'], p2: ['A2', 'pres near pret'], p3: ['A2 to B1', 'pret imp cmd pres'], p4: ['B1', 'perf pret imp plup cmd fut'], p5: ['B2', 'fut cond sub perf plup'], p6: ['B2 to C1', 'sub isub cond cperf psub'] };
export const PHASES = parse(`
# p1 | Phase 1 | You, your home and what you like
can L | Pick out facts in a short, clear announcement.
can R | Understand a simple text about someone's life.
can S | Describe a picture and say what you like.
can W | Introduce yourself in a short message.
== grammar | The present tense
Use the present for what's true now and for habits. Change the end of the verb for each person.
* Yo estudio, tú estudias, ella estudia. = I study, you study, she studies.
* Nosotros comemos aquí y ellos viven aquí. = We eat here, and they live here.
Some very common verbs don't follow the pattern.
* Tengo un perro. Soy de Chile. Voy al colegio. = I have a dog. I'm from Chile. I go to school.
? Mi hermana y yo ___ en la cocina. | comemos / comen / como | My sister and I are “nosotros”.
? ¿Dónde ___ tú? | vives / vive / vivo | “Tú” goes with -es.
? Los profesores ___ mucho. | trabajan / trabajamos / trabaja | They're “ellos”, so the ending is -an.
? Yo ___ al colegio en metro. | voy / va / vas | “Ir” is irregular: “yo voy”.
? Ella ___ doce años. | tiene / tienes / tengo | Age uses “tener”, and “ella” goes with “tiene”.
== grammar | Gustar
Spanish says that a thing pleases you. One thing takes gusta. More than one takes gustan. Activities take gusta.
* Me gusta el chocolate. Me gustan los perros. = I like chocolate. I like dogs.
* Me gusta nadar y leer. = I like swimming and reading.
Start with a and a name to say who likes it.
* A Bruno no le gusta el queso. = Bruno doesn't like cheese.
? Me ___ los gatos. | gustan / gusta / gusto | “Los gatos” is more than one.
? ¿Te ___ leer? | gusta / gustan / gustas | An activity takes “gusta”.
? A mis amigos ___ gusta el centro. | les / le / los | “A mis amigos” goes with “les”.
? A Abril ___ gusta la escalera. | le / la / se | “A Abril” goes with “le”.
? A nosotros no ___ gustan las espinacas. | nos / les / se | “A nosotros” goes with “nos”.
== listen | Un club para los martes
Hola a todos. Soy Elisa y tengo un club de cocina en el colegio.
El club es los martes y los jueves, de cuatro a cinco y media. Somos doce: siete chicas y cinco chicos.
Esta semana preparamos pizza. A Bruno no le gusta el queso, y por eso su pizza tiene mucho tomate.
No necesitas saber cocinar. Solo necesitas un delantal y hambre. El club es gratis.
Si te gusta la idea, habla conmigo en la cafetería. ¡Hasta el martes!
? When does the club meet? | On Tuesdays and Thursdays / Only on Tuesdays / Every afternoon | “Los martes y los jueves, de cuatro a cinco y media.”
? What is different about Bruno's pizza? | It has no cheese / It has no tomato / It's bigger | “A Bruno no le gusta el queso.”
? What do you have to bring? | An apron / Some cheese / Money | “Solo necesitas un delantal y hambre.”
? Who is Elisa talking to? | Pupils who might join / The parents / People who cook for a living | She says what you need and where to find her: she wants new members. | how
? How does she make the club sound easy? | She says you don't need to know how to cook / She says how long it takes to learn / She names a famous cook | “No necesitas saber cocinar.” | how
! Would you join this club? Say why, and mention one thing you heard. | 10 | Sí, porque me gusta la pizza y el club es gratis. No necesito saber cocinar.
== read | Mi lugar favorito
¡Hola! Soy Abril y vivo en Valparaíso, en Chile. Mi ciudad tiene muchas colinas y casas de todos los colores. Mi casa es amarilla y está muy arriba.
Mi lugar favorito es la escalera de mi calle. Tiene ciento sesenta y un escalones. Los vecinos suben despacio y hablan. Yo leo allí por la tarde, porque hay sombra y un gato gris que no es de nadie. Se llama Don Gris.
A mis amigos les gusta el centro comercial. A mí no me gusta: hay mucha gente y todo es caro. La escalera es gratis y tiene las mejores vistas del mar.
¿Y tú? ¿Cuál es tu lugar favorito? Escríbeme aquí abajo.
? What colour is Abril's home? | Yellow / Grey / Blue | “Mi casa es amarilla.” The cat is the grey one.
? Why does she read on the steps? | There's shade and a cat / Nobody else goes there / It's near the shops | “Hay sombra y un gato gris.”
? What does she think of the shopping centre? | It's crowded and expensive / It's fun with friends / It has the best views | “Hay mucha gente y todo es caro.”
? What kind of text is this? | A blog post / A letter to one friend / A news story | It has a title, it's about her own life, and she asks readers to write “aquí abajo”. | how
? Why does she give the exact number of steps? | To show how well she knows the place / To warn tourists / Because the steps are new | You only count steps you use every day. | how
! What's your favourite place? How is it like Abril's, or different? | 12 | Mi lugar favorito es la biblioteca. Es tranquila, como la escalera de Abril, pero no hay gatos. Está cerca de mi casa.
== speak | park
> En el dibujo hay una familia.
> El perro es pequeño y blanco.
@ ¿Quiénes son? ¿Qué hay en el parque? ¿Qué te gusta hacer a ti en un parque? = Who are they? What is there in the park? What do you like doing in a park? | 18 | hay ; es/son/está/están/lee/tiene ; me gusta/me gustan/me encanta
= En el dibujo hay una familia en el parque. El padre lee un libro y la niña tiene una cometa. Hay un perro blanco y manzanas en una manta. Hace sol. A mí me gusta jugar al fútbol en el parque con mis amigos.
== write | email | 40-85 | pres | años ; vivo ; colegio/clase ; gusta/gustan ; hermano/hermana/hermanos/hermanas/madre/padre ; amigo/amigos/amiga/amigas ; casa/ciudad
A class from Chile is going to write to yours. Send your partner an email. Introduce yourself, say what your school is like, and what you like and don't like.
= Hola, Abril:
= Me llamo Noor y tengo doce años. Vivo en Leeds con mi madre y mis dos hermanos. Mi colegio es grande y tiene un jardín. Me gusta el arte, pero no me gustan las matemáticas. A mis amigos les gusta el fútbol y a mí me gusta leer. ¿Cómo es tu colegio? ¿Qué te gusta hacer?
= Un saludo,
= Noor

# p2 | Phase 2 | Plans, routines and what you did
can L | Understand arrangements for a day out.
can R | Follow a short account of a week, in order.
can S | Describe a scene, and say what you did.
can W | Write about a day out and what comes next.
== grammar | What you're going to do
Use a form of ir, then a, then a verb that doesn't change.
* El autobús va a salir a las ocho. = The bus is going to leave at eight.
* Vamos a dibujar plantas. = We're going to draw plants.
A reflexive verb keeps its small word, at the end or right at the front.
* Voy a levantarme pronto. Me voy a levantar pronto. = I'm going to get up early.
? El viernes nosotros ___ a limpiar la playa. | vamos / van / voy | “Nosotros” goes with “vamos”.
? ¿Vas a ___ la comida? | llevar / llevas / llevo | After “ir a” the verb doesn't change.
? Mis padres van ___ comprar un coche. | a / de / en | It's always “ir a” and a verb.
? Creo que mañana ___ a llover. | va / van / voy | The weather is an it: “va”.
? El sábado voy a ___ a las diez. | levantarme / levantarse / levanto | The small word matches “yo”: “levantarme”.
== grammar | Reflexives and the preterite
With a reflexive verb, people do something to themselves. The small word changes: me, te, se, nos, os, se.
* Me ducho y me visto. = I shower and get dressed.
For one finished action, use the preterite.
* El martes Lucas llegó tarde. = On Tuesday Lucas was late.
* Ayer me levanté a las once. = Yesterday I got up at eleven.
? Mi hermano ___ ducha por la noche. | se / me / le | He does it to himself: “se”.
? Nosotros ___ acostamos a las diez. | nos / os / se | “Nosotros” goes with “nos”.
? Ayer Inés se ___ mucho. | aburrió / aburre / aburrí | “Ayer” is over, and Inés is she: “aburrió”.
? ¿Qué ___ tú el sábado pasado? | comiste / comió / comes | It's over, and “tú” goes with “comiste”.
? El domingo pasado yo ___ cien mensajes. | recibí / recibió / recibo | It's over, and “yo” goes with “recibí”.
== listen | La excursión del viernes
Buenos días, familias. Soy Andrés, el profesor de Ciencias.
El viernes vamos a ir al parque natural de las Dunas. El autobús va a salir a las ocho y cuarto de la puerta del colegio, no del aparcamiento.
Por la mañana vamos a caminar seis kilómetros y a dibujar plantas. Por la tarde vamos a limpiar la playa. El año pasado llenamos cuarenta bolsas. Este año queremos llenar menos.
Cada alumno tiene que llevar agua, una gorra, comida y zapatos viejos. Los móviles se quedan en casa. Sí, también los de los profesores.
Vamos a volver a las seis. Si llueve, vamos a ir el lunes. Gracias.
? Where does the bus leave from? | The school gate / The car park / The beach | “De la puerta del colegio, no del aparcamiento.”
? What did the pupils do last year? | They filled forty bags / They walked forty kilometres / They drew forty plants | “El año pasado llenamos cuarenta bolsas.”
? What stays at home? | Phones / Caps / Old shoes | “Los móviles se quedan en casa.”
? Why does he want to fill fewer bags this year? | It would mean the beach is cleaner / The bags are too heavy / There are fewer pupils | Less rubbish to pick up is good news. | how
? Why does he add “también los de los profesores”? | To show the rule is fair, with some humour / Because parents complained / Because teachers forgot last year | The same rule for everyone is easier to accept. | how
! Would you like to go on this trip? Give two reasons, using what you heard. | 14 | Sí, quiero ir porque me gusta dibujar plantas y porque es importante limpiar la playa. Pero no me gusta caminar seis kilómetros.
== read | Una semana sin pantallas
La semana pasada nuestra clase hizo un experimento: siete días sin móvil, sin ordenador y sin televisión. ¿El resultado? Una sorpresa.
El lunes fue fácil. El martes, Lucas llegó tarde al colegio, porque su despertador es el móvil. El miércoles, Inés se aburrió tanto que ordenó su habitación dos veces.
El jueves todo cambió. Encontramos un juego antiguo en la biblioteca y jugamos doce personas a la vez. El viernes, la abuela de Samir nos enseñó a hacer pan. El sábado nadie habló de pantallas.
El domingo, a las ocho de la noche, encendimos los móviles. Yo recibí doscientos mensajes. Leí diez. Los otros no eran importantes.
¿Vamos a hacerlo otra vez? Dieciocho alumnos dicen que sí. Cuatro dicen que no. Lucas va a comprar un despertador.
? Why was Lucas late on Tuesday? | His phone is his alarm clock / He went to bed late / He missed the bus | “Su despertador es el móvil.”
? What happened on Friday? | Samir's grandmother taught them to make bread / They found an old game / They turned their phones on | “La abuela de Samir nos enseñó a hacer pan.”
? How many messages did the writer read? | Ten / Two hundred / Twelve | “Recibí doscientos mensajes. Leí diez.”
? How is the text organised? | Day by day / As a list of rules / From the end to the beginning | Each step starts with a day of the week. | how
? What does the last sentence tell us about Lucas? | He's ready to depend less on his phone / He didn't like the week / He's going to be late again | He's buying an alarm clock so that he doesn't need the phone. | how
! Could you do a week without screens? Compare yourself with Lucas or Inés. | 16 | Creo que sí, pero es difícil. Yo también uso el móvil como despertador, como Lucas. Me gusta leer, y por eso no me aburro como Inés.
== speak | market
> La señora compra naranjas en el mercado.
> Ayer fui al mercado con mi madre.
@ ¿Qué hay en el mercado? ¿Qué hace la gente? ¿Qué compraste tú la última vez? = What is there at the market? What are people doing? What did you buy last time? | 20 | hay ; compra/vende/mira/quiere/lleva/está/son/tiene ; compré/fui/compramos/fuimos/comí
= En el dibujo hay un mercado con mucha fruta. Un hombre vende naranjas y una señora mayor compra. Un niño mira los peces. Son las once de la mañana. La semana pasada fui al mercado con mi padre y compré fresas y pan.
== write | blog | 55-110 | pret near | primero ; luego/después ; fui/fuimos ; comí/comimos ; próximo/próxima/otra vez ; clase/amigos/familia ; tarde/mañana ; gustó
Write a blog post about a day out. Say where you went and what you did. Then tell your readers what you're going to do next time.
= Un día en el castillo
= El sábado pasado fui al castillo con mi clase. Primero subimos a la torre y luego comimos en el jardín. Un pájaro se llevó el bocadillo de Hugo. Me gustó mucho la cocina antigua, pero no me gustó la cárcel.
= La próxima vez vamos a ir en verano y vamos a dormir en tiendas. Hugo va a llevar dos bocadillos. ¿Y tú? ¿Adónde fuiste el fin de semana?

# p3 | Phase 3 | Stories and advice
can L | Follow a personal story and why it's told.
can R | Understand a guide with advice, and its tone.
can S | Tell the story behind a picture.
can W | Write about a day when things went wrong.
== grammar | Preterite or imperfect?
The imperfect sets the scene: what was going on, what things were like, what used to happen. The preterite says what happened next.
* Era domingo y había mucha gente. De repente oí mi nombre. = It was Sunday and there were lots of people. Suddenly I heard my name.
Siempre, todos los días and mientras often go with the imperfect. Ayer, una vez and de repente often go with the preterite.
* De pequeño siempre jugaba allí. Una vez me perdí. = As a child I always played there. Once I got lost.
? Cuando ___ siete años, me perdí en un mercado. | tenía / tuve / tengo | Your age is part of the scene: imperfect.
? Todo estaba tranquilo. De repente alguien ___ mi nombre. | gritó / gritaba / grita | Something new happens: preterite.
? De pequeños, todos los veranos ___ a casa de mi abuela. | íbamos / fuimos / vamos | It happened again and again: imperfect.
? Ayer mi tía ___ tres sombreros. | compró / compraba / compra | One finished action: preterite.
? Mientras yo ___, sonó el teléfono. | dormía / dormí / duermo | It was going on when the phone rang: imperfect.
== grammar | Commands
To tell a friend to do something, use the he or she form. To say don't, use no and swap the vowel: -ar verbs take e, and the others take a.
* Pregunta. No preguntes. = Ask. Don't ask.
* Come. No comas. = Eat. Don't eat.
Eight short ones to learn: haz, pon, ten, ven, sal, di, ve, sé. Small words go on the end of a yes, and in front of a no.
* Siéntate aquí. No te sientes allí. = Sit here. Don't sit there.
? ___ tu nombre en el libro, por favor. | Escribe / Escribes / Escribir | A command to a friend uses the he or she form.
? Por favor, no ___ en el pasillo. | corras / corre / corres | After “no”, an -er verb swaps its vowel to a.
? ¡___ aquí, Nico! | Ven / Viene / Vienes | “Venir” has a short form: “ven”.
? No ___ sientes solo en el comedor. | te / se / lo | “Sentarse” with tú takes “te”, in front of a no.
? ___ los deberes antes de cenar. | Haz / Haces / Hace | “Hacer” has a short form: “haz”.
== listen | La mano equivocada
Cuando tenía siete años me perdí en un mercado de Oaxaca. Era domingo y había muchísima gente.
Yo iba de la mano de mi tía y miraba los pájaros de madera. De repente miré hacia arriba y la mano no era de mi tía. Era de una señora que me miraba tan sorprendida como yo.
No lloré. La señora me dio un trozo de mango y me preguntó: «¿De qué color es la ropa de tu tía?». Yo no lo sabía.
Después de media hora oí mi nombre. Mi tía estaba encima de una mesa y gritaba. En aquella mesa vendían sombreros, y el vendedor gritaba con ella.
Mi tía me abrazó, compró tres sombreros para dar las gracias y me dijo: «No se lo cuentes a tu madre». Hoy tengo cuarenta años. Mamá, si me escuchas, lo siento.
? How did the speaker get lost? | They were holding the wrong person's hand / They ran after a bird / They fell asleep | “La mano no era de mi tía.”
? What did the stranger want to know? | What colour the aunt's clothes were / What the aunt was called / Where the family lived | “¿De qué color es la ropa de tu tía?”
? Why did the aunt buy three hats? | To thank the man who helped her / To give one to the mother / Because it was sunny | “Compró tres sombreros para dar las gracias.”
? Why does the speaker talk to their mother at the end? | It's a joke: the secret is out at last / She was at the market that day / She sells hats | The aunt asked for it to stay secret, and now it's being told to everyone. | how
? How does the story keep you listening? | It shows things as a child saw them / It gives facts about the city / It uses formal language | We find out about the hand at the same moment as the child. | how
! Did something like this happen to you when you were small? Compare it with the story. | 22 | Cuando era pequeño me perdí en una playa. Yo también estaba muy sorprendido, pero lloré mucho. Un señor me ayudó y mi padre llegó a los diez minutos.
== read | Guía para sobrevivir al primer día
¿Colegio nuevo? Tranquilo. Nosotros también estuvimos perdidos. El año pasado, Carla entró en la clase equivocada y estuvo veinte minutos en Física. Aquí tienes nuestros consejos.
Llega diez minutos antes. El primer día siempre hay cola en la puerta.
Pregunta. Todos los profesores fueron alumnos, aunque algunos no lo recuerdan.
No te sientes solo en el comedor. Busca una mesa con gente que se ríe.
Escribe tu nombre en todo. Yo perdí tres calculadoras en un mes. Encontré una en la nevera.
Haz algo difícil. Yo no sabía cantar y fui al coro. Todavía no sé cantar, pero tengo siete amigos nuevos.
No tengas prisa. A mí me costó dos meses.
Y recuerda: el viernes ya no es el primer día.
? What happened to Carla? | She sat in the wrong class / She arrived late / She lost a calculator | “Entró en la clase equivocada.”
? What is the advice about lunch? | Sit where people are laughing / Eat early / Sit with a teacher | “Busca una mesa con gente que se ríe.”
? What did the writer get from the choir? | New friends / A good voice / Better marks | “Todavía no sé cantar, pero tengo siete amigos nuevos.”
? Why are so many verbs commands? | It's a guide that talks straight to the reader / It tells a story about the past / The school is strict | “Llega, pregunta, busca, escribe”: each tip tells you what to do. | how
? How does the writer make new pupils feel better? | By telling their own mistakes / By promising good marks / By saying there are no problems | Carla, the calculators and the choir are all things that went wrong. | how
! Which tip is the most useful for you, and why? Add one of your own, as a command. | 22 | El consejo más útil es el segundo, porque cuando llegué a mi colegio no pregunté nada y me perdí. Mi consejo: aprende los nombres de tus compañeros la primera semana.
== speak | station
> Eran las diez de la noche y llovía mucho.
> El autobús salió cinco minutos antes.
@ Cuenta la historia del dibujo. ¿Dónde estaba el chico? ¿Qué tiempo hacía? ¿Qué pasó? = Tell the story in the picture. Where was the boy? What was the weather like? What happened? | 28 | era/eran/estaba/llovía/hacía/había/tenía ; perdió/llegó/salió/se fue/corrió/llamó/tuvo/se rompió ; entonces/de repente/de pronto/luego/después/al final/por eso
= Eran las diez de la noche y llovía mucho. El chico tenía una maleta grande y corría a la parada. De repente el viento rompió su paraguas. Cuando llegó, el autobús ya se iba. El chico gritó, pero el conductor no lo oyó. Entonces llamó a su hermana y esperó una hora bajo la lluvia.
== write | diary | 75-140 | imp pret | de repente/de pronto ; primero ; luego/después ; entonces ; por fin/al final ; perd* ; encontr* ; mientras ; llovía/hacía/estaba
Write a diary entry about a day when everything went wrong. Set the scene, say what happened, and finish with something you learnt.
= Querido diario:
= Hoy era mi primer día en el equipo. Hacía frío y yo estaba nervioso. Primero perdí el autobús. Luego, mientras corría, se rompió mi mochila y todos los libros cayeron al suelo. Una señora me ayudó, pero su perro se comió mi bocadillo.
= Cuando llegué al campo no había nadie. Miré el móvil: el partido era mañana. Entonces vi a otro chico con la misma cara que yo. También era nuevo. Al final jugamos los dos solos hasta la una y me reí mucho.
= He aprendido una cosa: lee los mensajes hasta el final.

# p4 | Phase 4 | Points of view
can L | Follow an interview and pick out reasons.
can R | Compare two opinions on the same problem.
can S | Explain what has happened in a scene, and give advice.
can W | Write about a problem and how it will change.
== grammar | The perfect tenses
He hecho links the past to now: experiences, and anything in a time that isn't over. Había hecho goes one step further back than another past event.
* He grabado cuatrocientos sonidos. = I've recorded four hundred sounds.
* Cuando llegó el cartel, Julián ya había escrito tres cartas. = When the sign arrived, Julián had already written three letters.
Some participles are irregular: hecho, visto, dicho, escrito, puesto, vuelto, abierto, roto.
? Todavía no ___ el sonido de la nieve. | he grabado / he grabada / ha grabado | “Yo” goes with “he”, and the participle never changes.
? Esta semana ___ un cartel nuevo en la plaza. | he visto / he veído / he vido | “Ver” makes “visto”.
? ¿Quién ha ___ la ventana? | roto / rompido / rota | “Romper” makes “roto”.
? Cuando volví, mi abuelo ya se ___. | había dormido / ha dormido / duerme | It happened before you came back: one step further back.
? Nunca ___ nada tan raro. | hemos oído / habemos oído / hemos oyido | “Nosotros” goes with “hemos”, and “oír” makes “oído”.
== grammar | The future, and formal commands
Add the future endings to the whole verb: -é, -ás, -á, -emos, -éis, -án. Next to si, keep the present.
* Haré un mapa y la gente podrá oírlo. = I'll make a map, and people will be able to hear it.
* Si usted quiere, escribiremos juntos. = If you like, we'll write together.
To tell usted or ustedes what to do, swap the vowel, with or without no.
* Quiten el cartel y pongan dos porterías. = Take down the sign and put up two goals.
? El año que viene ___ un mapa de sonidos. | haremos / haceremos / hicimos | “Hacer” is short in the future: “har-”.
? Si ___ silencio, oirás el mar. | hay / habrá / haya | Next to “si”, keep the present.
? Señores, ___ despacio, por favor. | salgan / salen / salir | A command to “ustedes” swaps the vowel: “salgan”.
? ¿___ tú venir al concierto del sábado? | Podrás / Poderás / Podrán | “Poder” is short in the future, and “tú” ends in -ás.
? Señora, no ___ la ventana. | abra / abre / abres | A command to “usted” swaps the vowel: “abra”.
== listen | La chica que colecciona sonidos
A: Nadia tiene quince años y colecciona sonidos. ¿Cómo empezó todo?
B: Mi abuelo perdió la vista hace tres años. Un día fui al mar sin él y, cuando volví, me preguntó: «¿Cómo sonaba hoy?». No supe qué contestar. No había escuchado. Así que volví al día siguiente con el móvil y lo grabé.
A: ¿Cuántos sonidos has grabado desde entonces?
B: Más de cuatrocientos. He grabado trenes, una tortilla, la puerta de mi colegio y a mi hermana cuando se enfada.
A: ¿Cuál ha sido el más difícil?
B: La nieve. Casi no suena. He subido tres veces a la sierra y todavía no lo he conseguido.
A: ¿Qué harás con todo eso?
B: Haré un mapa. La gente podrá tocar una calle y oírla. Hay sonidos que van a desaparecer, como la campana de la fábrica vieja.
A: ¿Algún consejo para empezar?
B: No compres nada. Siéntate en un banco, cierra los ojos y cuenta los sonidos. Si llegas a diez, ya has empezado.
? ¿Qué le hizo empezar? | Una pregunta de su abuelo / Un trabajo del colegio / Un móvil nuevo | “¿Cómo sonaba hoy?”, y ella no supo contestar.
? ¿Qué no ha conseguido grabar todavía? | La nieve / El mar / Los trenes | “He subido tres veces a la sierra y todavía no lo he conseguido.”
? ¿Para qué servirá el mapa? | Para oír cada calle / Para encontrar la playa / Para vender canciones | “La gente podrá tocar una calle y oírla.”
? ¿Por qué menciona la campana de la fábrica? | Porque es un sonido que se va a perder / Porque le da miedo / Porque su abuelo trabaja allí | “Hay sonidos que van a desaparecer.” Explica por qué importa grabar. | how
? ¿Qué nos dice de Nadia la frase «no había escuchado»? | Que reconoce que no prestaba atención / Que oye mal / Que no le gusta el mar | Es sincera sobre su error, y de ahí nace el proyecto. | how
! ¿Qué sonido de tu barrio vas a grabar tú? ¿Por qué? Relaciónalo con lo que dice Nadia. | 30 | Voy a grabar el mercado de los sábados, porque todos gritan los precios y es muy divertido. Como dice Nadia, hay sonidos que van a desaparecer, y en mi barrio ya han cerrado dos tiendas este año.
== read | Dos cartas sobre una pelota
Señor director:
Esta semana he visto un cartel nuevo en la plaza de mi barrio: «Prohibido jugar a la pelota». Vivo aquí desde hace cuarenta años. Cuando mis hijos eran pequeños, aquella plaza era su segunda casa. Nunca rompieron nada. Bueno, una ventana, y la pagamos.
Ahora los niños juegan en casa, delante de una pantalla, y luego nos quejamos. Quiten el cartel y pongan dos porterías.
Amparo Lillo
Señora Lillo:
Yo pedí ese cartel. Trabajo de noche y duermo de día. El mes pasado la pelota golpeó mi ventana treinta y una veces; las he contado. No odio a los niños. Tengo dos.
Antes había escrito tres cartas al ayuntamiento para pedir un campo en la calle Norte, donde hay un terreno vacío desde hace diez años. Nadie ha contestado. El cartel, en cambio, llegó en cuatro días. Prohibir es más rápido.
Si usted quiere, escribiremos juntos la cuarta carta.
Julián Mora
? ¿Qué pide Amparo? | Que quiten el cartel y pongan porterías / Que le paguen una ventana / Que cierren la plaza | “Quiten el cartel y pongan dos porterías.”
? ¿Por qué pidió Julián el cartel? | Porque duerme de día / Porque no le gustan los niños / Porque rompieron su ventana | “Trabajo de noche y duermo de día.”
? ¿Qué había hecho antes Julián? | Pedir un campo en otro lugar / Hablar con Amparo / Comprar un terreno | “Había escrito tres cartas al ayuntamiento para pedir un campo.”
? ¿Qué critica con «prohibir es más rápido»? | Que el ayuntamiento elige la solución fácil / Que las cartas llegan tarde / Que los vecinos no escriben | Tres cartas sin respuesta, y un cartel en cuatro días. | how
? ¿Qué tipo de texto es? | Cartas a un periódico: hay saludo, opinión y firma / Una noticia: hay fecha y testigos / Un cuento: hay un narrador | Empieza con “Señor director” y cada carta lleva su firma. | how
! ¿Con quién estás más de acuerdo? Da una razón y usa algo del texto. | 30 | Estoy más de acuerdo con Julián, porque ha buscado una solución para todos. Amparo tiene razón cuando dice que los niños necesitan jugar, pero él no puede dormir. Un campo en la calle Norte será mejor para los dos.
== speak | kitchen
> Han dejado la tarta en el horno demasiado tiempo.
> Abrid la ventana y no toquéis la bandeja.
@ ¿Qué ha pasado en esta cocina? ¿Qué habían planeado? ¿Qué consejo les das? = What has happened in this kitchen? What had they planned? What advice do you give them? | 35 | ha/han/se ha/se han ; había/habían/querían/iban a ; abrid/limpiad/llamad/apagad/comprad/no/tienen que/deben ; porque/por eso/así que/cuando
= Dos chicos han querido hacer una tarta, pero se ha quemado. Hay humo en la cocina y harina en el suelo. Habían planeado una sorpresa para el cumpleaños de su madre, así que están muy preocupados. El gato se ha comido las fresas. Mi consejo: abrid la ventana, limpiad el suelo y comprad un helado, porque ella llegará en media hora.
== write | article | 95-170 | perf fut | problema ; todavía ; ya ; por eso/así que ; además ; en mi opinión/creo que ; si ; alumn*/vecin*/profesor* ; solución
Write an article for your school website about a problem at your school. Say what has happened, what people have already tried and what will change.
= El comedor más ruidoso de la ciudad
= Este curso, el comedor de nuestro colegio ha tenido un problema: el ruido. Una alumna de Ciencias lo ha medido, y es más alto que el de una calle con mucho tráfico.
= Los profesores ya han probado varias cosas. Han puesto carteles, han cambiado las mesas y hasta han apagado la luz. Nada ha funcionado todavía. Además, muchos alumnos comen en cinco minutos y salen con dolor de cabeza.
= En mi opinión, la solución no es el silencio. Por eso el comité de alumnos ha propuesto dos turnos más pequeños. Empezaremos en enero. Si funciona, tendremos música tranquila los viernes y podremos hablar sin gritar.
= ¿Y si no funciona? Entonces escribiremos otro artículo.

# p5 | Phase 5 | The world we want
can L | Follow a report and the different views in it.
can R | Understand a personal letter with a serious purpose.
can S | Compare two possible futures and say what you'd do.
can W | Write a speech that asks people to act.
== grammar | Future and conditional
The future says what will happen, and the conditional what would. They share the same short fronts, such as tendr-, saldr-, podr-, har- and dir-.
* El domingo votarán. Yo votaría que no. = On Sunday they'll vote. I'd vote no.
The conditional also reports what someone said would happen, and makes a request polite.
* Dijeron que daría trabajo. ¿Podrías ayudarme? = They said it would bring jobs. Could you help me?
? Yo en tu lugar ___ la verdad. | diría / deciría / diré | “En tu lugar” imagines being you: conditional, with the short front “dir-”.
? El domingo que viene los vecinos ___ sobre el bosque. | votarán / votarían / votaron | It will happen: future.
? Me ___ mucho conocer tu país. | gustaría / gustarían / gustaré | One activity, and a wish: “gustaría”.
? ¿Qué ___ ustedes con un bosque? | harían / hacerían / haría | “Hacer” is short here too, and “ustedes” ends in -ían.
? El año pasado prometieron que el pueblo ___ más limpio. | estaría / estará / esté | “Estará” becomes “estaría” when you report it from the past.
== grammar | The present subjunctive
Use it after wishes, doubts, feelings and aims, when someone or something else does the second verb.
* Espero que haya peces. No creo que les preocupe. = I hope there are fish. I don't think it worries them.
* Te lo cuento para que lo sepas. = I'm telling you so that you know.
Use it after cuando too, when the moment hasn't come yet.
* Cuando leas esto, seré mayor. = When you read this, I'll be older.
? No quiero que el bosque ___ un parque temático. | sea / es / será | Not wanting something takes the subjunctive.
? Cuando ___ esta carta, yo tendré sesenta años. | abras / abres / abrirás | It hasn't happened yet: subjunctive after “cuando”.
? Escribo para que tú lo ___. | sepas / sabes / sabrás | “Para que” always takes the subjunctive.
? Es una lástima que no ___ peces. | haya / hay / habrá | A feeling about something takes the subjunctive.
? Creo que el río ___ sucio. | está / esté / estuviera | “Creo que” states something as true: indicative.
== listen | El pueblo que compró un bosque
Hoy viajamos a Robledal, un pueblo de trescientos habitantes que ha comprado un bosque. Sí, han oído bien.
El bosque era de una empresa que quería cortarlo. Los vecinos se enteraron un martes. «Ninguno de nosotros tenía dinero», cuenta Aitana, que entonces tenía dieciséis años. «Pero pensamos que, si cada uno ponía un poco, alguien nos escucharía».
Vendieron pasteles, organizaron conciertos y escribieron a la radio. En ocho meses reunieron la mitad. La otra mitad la puso una fundación, con una condición: que el bosque no se venda nunca.
Ahora llega lo difícil. Algunos quieren que se abra un camping; dicen que daría trabajo a los jóvenes. Otros temen que los turistas lo estropeen. Aitana, que estudia Biología, prefiere que haya solo visitas guiadas. «Quiero que mis nietos se pierdan en él», dice. «Un poco. Con cobertura, si puede ser».
El domingo votarán. Sea cual sea el resultado, los árboles seguirán allí. Algunos tienen cuatrocientos años. No creo que les preocupe mucho el domingo.
? ¿Para qué compraron el bosque? | Para que nadie lo cortara / Para abrir un camping / Para venderlo más caro | “El bosque era de una empresa que quería cortarlo.”
? ¿Qué condición puso la fundación? | Que no se venda nunca / Que haya visitas guiadas / Que se vote cada año | “Que el bosque no se venda nunca.”
? ¿En qué no están de acuerdo ahora? | En cómo usar el bosque / En quién lo compró / En cuánto costó | Unos quieren un camping. Otros temen a los turistas.
? ¿Qué quiere decir Aitana con «que se pierdan en él»? | Que siga siendo un bosque de verdad / Que no haya caminos seguros / Que sus nietos no vayan | Para perderse hace falta un bosque grande y salvaje. Lo de la cobertura es una broma. | how
? ¿Qué efecto tiene la última frase? | Recuerda que los árboles duran más que nuestras discusiones / Anuncia el resultado de la votación / Critica a los vecinos | Cuatrocientos años frente a un domingo. | how
! ¿Qué votarías tú? Explica por qué y responde a quien piense lo contrario. | 40 | Yo votaría por las visitas guiadas, porque el bosque necesita tranquilidad. Entiendo que un camping daría trabajo a los jóvenes, pero no creo que valga la pena si los turistas lo estropean. Además, los guías también tendrían un trabajo todo el año.
== read | Carta para abrir en 2075
Querida persona del futuro:
No sé cómo te llamas ni si todavía se escriben cartas. Me llamo Gael, tengo dieciséis años y escribo esto en clase, porque vamos a enterrar una caja en el patio y la abrirán dentro de cincuenta años.
Supongo que esperas que te hable de tecnología. Prefiero hablarte del río. Cuando leas esto, espero que haya peces. Hoy no hay. Los mayores dicen que se bañaban en él, y lo cuentan como quien habla de un país al que ya no se puede viajar.
Me gustaría decirte que hicimos todo lo posible. Sería mentira. Hemos plantado árboles y hemos dejado de usar bolsas de plástico, pero seguimos comprando zapatillas que no necesitamos. Yo tengo cuatro pares. Te lo cuento para que no creas que éramos malos: éramos gente distraída.
Te pido tres cosas. Que no te rías de nuestra ropa. Que busques en la caja una semilla de encina y la plantes donde quieras. Y que, si el río está limpio, te bañes una vez por mí, aunque esté frío.
Si no hay río, no sé qué decirte. Quizá tú tengas que escribir una carta mejor que esta.
Un abrazo desde muy lejos y desde el mismo sitio,
Gael
? ¿A quién escribe Gael? | A alguien que abrirá una caja dentro de cincuenta años / Al alcalde de su ciudad / A un amigo que vive lejos | “La abrirán dentro de cincuenta años.”
? ¿Cómo está el río ahora? | Sin peces / Limpio / Seco | “Espero que haya peces. Hoy no hay.”
? ¿Qué hay en la caja, además de la carta? | Una semilla / Unas zapatillas / Una bolsa de plástico | “Que busques en la caja una semilla de encina.”
? ¿Por qué cuenta que tiene cuatro pares de zapatillas? | Para reconocer su parte de culpa / Para presumir / Para hablar de moda | No culpa solo a los demás: “Yo tengo cuatro pares.” | how
? ¿Qué significa «desde muy lejos y desde el mismo sitio»? | Lejos en el tiempo, pero en el mismo lugar / Que Gael vive en otro país / Que Gael va a mudarse | La caja está en el patio. Lo que los separa son cincuenta años. | how
! ¿Qué le dirías tú a alguien de 2075? Usa una idea de Gael y añade otra tuya. | 40 | Le diría que busque un lugar que todavía exista y que lo cuide, como pide Gael con el río. También le contaría que mi abuela plantó un limonero. Espero que siga vivo y que alguien haga limonada. No creo que las grandes promesas sirvan sin esas cosas pequeñas.
== speak | river
> Si no cambiamos, el río estará más sucio.
> Es importante que todos usemos menos plástico.
@ Compara los dos lados del dibujo. ¿Qué futuro es más probable? ¿Qué harías tú? = Compare the two sides of the picture. Which future is more likely? What would you do? | 45 | izquierda/derecha/un lado/otro lado ; será/habrá/podremos/tendremos/viviremos/estará/seguirá ; haría/cambiaría/usaría/pondría/plantaría/iría/votaría/compraría ; que haya/que sea/que todos/para que/ojalá/espero que/quiero que
= A la izquierda hay fábricas, humo y un río lleno de basura. A la derecha, en cambio, se ven árboles, bicicletas y tejados con placas solares. Creo que el futuro será una mezcla de los dos. Si no hacemos nada, tendremos la parte izquierda dentro de pocos años. Yo iría al colegio en bicicleta y compraría menos ropa. Espero que los políticos escuchen, para que haya un río limpio cuando yo sea mayor.
== write | speech | 125-210 | fut cond sub | medio ambiente ; futuro ; es importante que ; para que ; espero que/ojalá ; además ; sin embargo ; propongo ; juntos/juntas
Your school council will let you speak for two minutes. Propose one change that would help the environment. Say what would happen, and ask people to act.
= Buenos días, compañeros. Seré breve, porque sé que tenéis hambre. Precisamente de eso quiero hablar.
= Cada día, en nuestro comedor, tiramos doce kilos de comida. Los he pesado yo, con guantes. Si seguimos así, este curso tiraremos más de dos mil.
= Propongo una cosa muy sencilla: dos tamaños de plato. Quien tenga poca hambre pedirá el pequeño y podrá repetir. No costaría nada y, además, ahorraríamos dinero para que haya mejor fruta. Sin embargo, solo funcionará si lo hacemos juntos.
= Sé que algunos pensaréis que doce kilos no cambiarán el futuro del medio ambiente. Yo tampoco creo que un plato pequeño salve el planeta. Pero es importante que empecemos por algo que está delante de nosotros, literalmente.
= Espero que mañana, cuando estéis en la cola, os acordéis de esto y elijáis. Muchas gracias. Y buen provecho.

# p6 | Phase 6 | What if?
can L | Follow a story with layers of meaning.
can R | Analyse an essay and the writer's choices.
can S | Interpret a picture and imagine other outcomes.
can W | Write a reflective piece about how things might have been.
== grammar | If it were: the imperfect subjunctive
Take the ellos form of the preterite, take off -ron and add -ra, -ras, -ra, -ramos, -rais, -ran. After si, it's for something unreal, with the conditional in the other half.
* Si pudiéramos cambiarnos una semana, aceptaría. = If we could swap for a week, I'd accept.
Past requests and wishes take it too.
* Nos pidieron que lleváramos un objeto. = They asked us to bring an object.
? Si ___ más tiempo, leería todos los días. | tuviera / tendría / tengo | Unreal now: imperfect subjunctive after “si”.
? El profesor pidió que ___ un objeto familiar. | lleváramos / llevamos / llevaríamos | A request in the past: imperfect subjunctive.
? Me gustaría que me ___ la verdad. | dijeras / dirías / dices | A polite wish for someone else: imperfect subjunctive.
? Si no ___ tan tarde, te llamaría. | fuera / sería / será | It is late, so “si” imagines the opposite.
? Abrió la puerta sin que nadie lo ___. | oyera / oyó / oiría | “Sin que” always takes the subjunctive.
== grammar | If it had been: hubiera and habría
For a past that never happened, use si and hubiera with a participle, then habría with a participle.
* Si la hubiera abierto, habría visto dos mantas. = If I'd opened it, I would have seen two blankets.
Ojalá with hubiera is a regret. Haya with a participle is for a doubt or a feeling about something already done.
* Ojalá la hubiéramos guardado. = If only we had kept it.
* Me alegro de que hayas venido. = I'm glad you've come.
? Si mi abuelo ___ un buscador, me habría contestado enseguida. | hubiera tenido / habría tenido / tuvo | “Si” and a past that didn't happen: “hubiera”.
? Si hubieras llamado, ___ a buscarte. | habría ido / iré / haya ido | The result that never came: “habría”.
? Ojalá ___ aquella bolsa. | hubiéramos guardado / habríamos guardado / guardaremos | A regret about the past: “hubiéramos”.
? Me sorprende que nadie ___ la maleta todavía. | haya abierto / ha abierto / abrió | A feeling about something done or not done: “haya”.
? De haberlo sabido, no ___ nada. | habría dicho / haya dicho / diga | “De haberlo sabido” is another way to say “si lo hubiera sabido”.
== listen | La maleta que nadie abre
En casa de mis padres hay una maleta que nadie puede abrir. No está cerrada con llave. Simplemente, nadie puede.
Era de mi bisabuela Remedios, que en 1939 cruzó la frontera a pie con dos hijos y esa maleta. En Francia le preguntaron qué llevaba. «Lo necesario», dijo. Cuando murió, mi abuela la puso encima de un armario y nos hizo prometer que no la abriríamos. Si la abríamos, decía, dejaría de ser suya.
Durante años imaginé qué habría dentro. A los ocho, joyas. A los doce, un mapa. A los quince, cartas de un amor imposible. Si me hubieran dejado abrirla, habría visto, seguramente, un par de mantas. Y la maleta habría terminado en la basura.
El año pasado, en clase de Historia, nos pidieron que lleváramos un objeto familiar. La llevé. La puse en la mesa, cerrada. El profesor me preguntó si no quería que viéramos lo que contenía. Le contesté que eso era justo lo que contenía.
Nadie habló durante un momento. Luego un compañero, Yusuf, que llegó hace cuatro años y nunca cuenta nada, levantó la mano. «Nosotros trajimos una bolsa de deporte», dijo. «Ojalá la hubiéramos guardado».
? ¿Por qué nadie abre la maleta? | Porque se lo prometieron a la abuela / Porque se perdió la llave / Porque está rota | “Nos hizo prometer que no la abriríamos.”
? ¿Qué respondió Remedios en la frontera? | Que llevaba lo necesario / Que llevaba dos mantas / Que no llevaba nada | “«Lo necesario», dijo.”
? Según el narrador, ¿qué habría pasado si la hubieran abierto? | Que habría perdido su valor para ellos / Que habrían encontrado joyas / Que se la habrían dado al profesor | “La maleta habría terminado en la basura.”
? ¿Qué quiere decir «eso era justo lo que contenía»? | Que lo que guarda es el misterio / Que no había nada dentro / Que el profesor ya lo sabía | Lo que vale de la maleta es no saber: cada uno pone algo dentro. | how
? ¿Qué función tiene Yusuf en el relato? | Une una historia antigua con una de hoy / Hace reír a la clase / Descubre el secreto | Él también tuvo que irse, y lamenta no haber guardado su bolsa. | how
! ¿Qué objeto de tu familia llevarías tú? ¿Qué contaría de vosotros? Relaciónalo con la maleta. | 55 | Llevaría la cuchara de madera de mi abuela, que está quemada por un lado. Con ella aprendió a cocinar mi madre, y después yo. Si alguien la viera en un mercado, no daría ni un euro por ella. Como la maleta, no vale por lo que es, sino por lo que cada uno recuerda al verla. Ojalá hubiera preguntado quién la quemó.
== read | Si mi abuelo hubiera tenido un buscador
Mi abuelo no sabía muchas cosas, y lo sabía. Cuando le preguntaba por qué el mar era salado, se tocaba la barbilla y decía: «Vamos a pensarlo». Y lo pensábamos. Llegamos a la conclusión de que los pescadores lloraban mucho.
Si hubiera tenido un buscador, me habría contestado en cuatro segundos: los ríos arrastran sales de las rocas. Yo habría dicho «ah». Habríamos seguido andando.
No voy a decir que antes se vivía mejor; es lo que dice todo el que ha olvidado el dolor de muelas. Si en su casa hubiera habido antibióticos, mi abuelo habría conocido a su hermana. Me parece injusto, además, que quienes aprendimos con enciclopedias acusemos de pereza a quienes aprenden con pantallas. Nosotros también copiábamos, solo que a mano.
Lo que me inquieta es otra cosa. Una respuesta inmediata cierra la puerta justo cuando íbamos a entrar. No creo que el problema sea saber demasiado, sino dejar de aguantar el rato en que no se sabe. En ese rato, que es incómodo, se inventan las hipótesis, los cuentos y buena parte de la ciencia.
Hace un mes mi hija me preguntó por qué las olas hacen ruido. Tenía el móvil en la mano. Habría sido facilísimo. Me toqué la barbilla, que ya se parece bastante a la de él, y le dije que lo pensáramos.
Cree que las olas se quejan porque nunca las dejan quedarse. Algún día leerá que son burbujas de aire. Espero que, cuando lo lea, le parezca que las dos cosas son verdad.
? ¿Qué hacía el abuelo cuando no sabía algo? | Buscar una explicación con su nieto / Mirarlo en un libro / Cambiar de tema | “Vamos a pensarlo. Y lo pensábamos.”
? ¿Para qué menciona los antibióticos? | Para admitir que el progreso salva vidas / Para criticar a los médicos / Para hablar de una enfermedad suya | Su hermana murió sin ellos: antes no se vivía mejor.
? ¿Qué le inquieta de verdad? | Que no soportemos el momento de no saber / Que los niños copien / Que haya demasiada información | “Dejar de aguantar el rato en que no se sabe.”
? ¿Qué recurso une el principio y el final? | El gesto de tocarse la barbilla / Una cita de un científico / Una lista de datos | El abuelo lo hacía, y ahora lo hace él: es una herencia. | how
? ¿Qué relación hay al final entre la ciencia y el cuento? | Las dos explicaciones valen, cada una a su manera / La ciencia se equivoca / Los cuentos engañan a los niños | “Le parezca que las dos cosas son verdad.” | how
! ¿Nos quitan algo las respuestas rápidas? Da tu opinión con un ejemplo y responde al texto. | 55 | Estoy de acuerdo solo en parte. Si no hubiera podido buscar cómo se arregla una bicicleta, la mía seguiría en el garaje. Sin embargo, el texto acierta en algo: cuando busco enseguida el final de un problema, no lo entiendo mejor. Me gustaría que los profesores nos dejaran diez minutos sin pantallas antes de responder. Quizá entonces nos equivocaríamos más, pero las respuestas serían nuestras.
== speak | wall
> Si no hubiera un muro, jugarían todos juntos.
> Es posible que el hombre se sienta solo.
@ ¿Qué crees que representa este dibujo? ¿Qué habría pasado si nadie hubiera construido el muro? = What do you think this picture stands for? What would have happened if nobody had built the wall? | 55 | representa/simboliza/muestra/parece/significa ; si ; hubiera/hubieran/hubiese/fuera ; habría/habrían/sería/serían/podrían ; quizá/tal vez/es posible que/no creo que
= A mi parecer, el dibujo muestra dos soledades. A un lado del muro, los niños han perdido la pelota; al otro, un hombre mayor la tiene en las manos y no sabe qué hacer con ella. Quizá la escalera representa la posibilidad de acercarse. Si nadie hubiera construido el muro, el hombre habría devuelto la pelota y los niños sabrían su nombre. Es posible que incluso jugara con ellos. No creo que el muro sea lo más difícil de saltar. Lo difícil es ser el primero en subir.
== write | article | 150-250 | psub cperf cond | habría nacido/hubiera nacido ; quizá/tal vez ; me gustaría ; sin embargo/en cambio/pero ; atrev* ; imagin* ; ojalá ; si pudiera/si pudiéramos ; renunci*
How would your life have been if you'd been born somewhere else, or at another time? Write an article for a magazine.
= Si hubiera nacido en el faro
= Mi bisabuelo fue farero. Si mi abuelo hubiera seguido el oficio, y mi madre también, yo habría nacido en una isla de dos kilómetros y no en un quinto piso.
= No habría tenido vecinos. Habría aprendido a leer las nubes antes que las letras y habría ido a la escuela en barca, los días en que el mar lo permitiera. No habría conocido a Sofía, mi mejor amiga, que vive dos plantas más abajo, y me cuesta imaginar quién sería yo sin ella.
= También habría ganado cosas. Si hubiera crecido con tanto silencio, hoy sabría estar solo sin mirar una pantalla. Me gustaría que alguien me enseñara.
= A veces pienso que esa otra persona existe y que, desde su ventana, se pregunta cómo sería vivir rodeada de gente. Si pudiéramos cambiarnos una semana, aceptaría sin dudarlo. Pero solo una semana. No creo que me atreviera a quedarme: el quinto piso también es una isla, y ya conozco todas sus mareas.
`).map((u) => ({ ...u, cefr: EXTRA[u.id][0], drill: EXTRA[u.id][1].split(' ') }));

/** The four criteria, with a rubric in plain words. People can rewrite every line of it, and theirs is kept on the device. */
export const CRITERIA = {
  listen: { letter: 'A', name: 'Listening', bands: ['I caught a few words. I know roughly what it was about.', 'I got the main idea and some of the facts, but I missed details or guessed.', 'I got the main idea and most of the details. I can say who was speaking and why.', 'I got the details, even the ones that were only hinted at. I can say how it was put together and link it to my own life.'] },
  read: { letter: 'B', name: 'Reading', bands: ['I picked out words I know. I needed help to follow it.', 'I followed the main points, but skipped the parts I didn\'t understand.', 'I followed nearly all of it. I can say what kind of text it is and who it\'s for.', 'I followed all of it, even what isn\'t said outright. I can explain the writer\'s choices and give my own view with examples.'] },
  speak: { letter: 'C', name: 'Speaking', bands: ['I said single words or short phrases, with long stops.', 'I said simple sentences. A patient listener would follow me.', 'I linked my sentences and used the grammar of this phase. My slips didn\'t get in the way.', 'I kept going, gave details and reasons, and used a range of words and tenses. I was easy to understand.'] },
  write: { letter: 'D', name: 'Writing', bands: ['I wrote words or short phrases. I only did part of the task.', 'I wrote simple sentences and did the task. My mistakes sometimes hide what I mean.', 'I did the whole task in the right kind of text. My ideas are linked and most of the grammar is right.', 'My text does its job for the reader. It\'s well organised, varied and accurate, and I chose the tenses with care.'] },
};
export const BANDS = ['1 to 2', '3 to 4', '5 to 6', '7 to 8'];
