// Spanish: the placement test, and two versions of each level test so a second try isn't the same. The format is explained in format.js.
import { parse } from './format.js';
export const PLACE = parse(`
# a1 | Placement A1 | Four quick questions
== grammar | A1
? Yo ___ de México. | soy / es / eres / son | “Yo” goes with “soy”.
? A mi hermana ___ gustan los gatos. | le / la / me / les | “A mi hermana” goes with “le”.
== read | En la puerta del museo
Abierto de martes a domingo, de diez a dos. Los lunes está cerrado.
? When can you visit? | Sunday at 11 / Monday at 11 / Tuesday at 4 / Saturday at 9 | It's open from Tuesday to Sunday, ten to two.
== listen | Un día normal
Me levanto a las siete menos cuarto y voy al colegio en bicicleta.
? What time does the speaker get up? | 6:45 / 7:15 / 7:45 / 6:15 | “Las siete menos cuarto” is a quarter to seven.

# a2 | Placement A2 | Four quick questions
== grammar | A2
? Ayer ___ una película muy buena. | vimos / vemos / veremos / ver | “Ayer” is over: preterite.
? De pequeña, Eva ___ al río todos los días. | iba / fue / va / irá | A habit in the past: imperfect.
== read | Un mensaje
Lo siento, no puedo ir al cine esta noche. Mi hermano está enfermo y tengo que quedarme con él. ¿Vamos mañana?
? Why can't they go tonight? | They have to look after their brother / They're ill / They've lost the tickets / They have to work | “Mi hermano está enfermo y tengo que quedarme con él.”
== listen | En la calle
Sigue todo recto y cruza el puente. Después toma la segunda calle a la izquierda. El hotel está al lado de un banco.
? What do you do after the bridge? | Take the second street on the left / Take the first street on the left / Take the second street on the right / Go straight on to the bank | “Toma la segunda calle a la izquierda.”

# b1 | Placement B1 | Four quick questions
== grammar | B1
? Te aconsejo que ___ más por la noche. | duermas / duermes / dormir / dormirás | Advice to someone else takes the subjunctive.
? Cuando llegué a la estación, el tren ya ___. | había salido / ha salido / sale / saldrá | It left before I got there: pluperfect.
== read | El primer empleo
El primer mes en la cafetería fue un desastre. Confundía los pedidos, rompí nueve tazas y un cliente me preguntó si era una cámara oculta. Mi jefe nunca gritó. Solo me dijo que a él también le había pasado. Ahora enseño yo a los nuevos, y les escondo las tazas buenas.
? ¿Qué se entiende sobre el jefe? | Que fue paciente / Que lo echó del trabajo / Que se enfadó por las tazas / Que gastaba bromas a los clientes | “Nunca gritó” y le contó que a él le había pasado lo mismo.
== listen | Un cambio de planes
Pensábamos ir a la playa, pero han dicho que va a llover todo el fin de semana. Si mejora el tiempo, iremos el domingo. Si no, nos quedaremos en casa y haremos una pizza.
? ¿Qué harán si llueve? | Quedarse en casa / Ir a la playa el domingo / Salir a cenar / Cambiar el viaje de mes | “Si no, nos quedaremos en casa y haremos una pizza.”

# b2 | Placement B2 | Four quick questions
== grammar | B2
? Si ___ más dinero, viajaría por todo el mundo. | tuviera / tendría / tengo / tenga | Unreal now: imperfect subjunctive after “si”.
? No creo que ___ razón. | tengas / tienes / tendrás / tener | “No creo que” casts doubt: subjunctive.
== read | Una obra en la plaza
El ayuntamiento asegura que la obra terminará en primavera. No dice de qué año. Los comerciantes, que ya celebraron una inauguración en 2023, han colgado un cartel en la valla: «Reservamos mesa para la próxima».
? ¿Qué actitud tienen los comerciantes? | Se burlan de los retrasos / Apoyan al ayuntamiento / Están contentos con la fecha / No saben nada de la obra | El cartel es una broma: no se creen la promesa.
== listen | Una opinión
Yo no digo que el teletrabajo sea malo. Lo que digo es que no a todo el mundo le conviene. Si mi casa fuera más grande, quizá pensaría otra cosa, pero trabajar en la cocina con dos niños no es trabajar.
? ¿Qué piensa del teletrabajo? | Que depende de las condiciones de cada uno / Que debería prohibirse / Que es perfecto para las familias / Que se trabaja más que en la oficina | “No a todo el mundo le conviene.”

# c1 | Placement C1 | Four quick questions
== grammar | C1
? Es un escritor ___ novelas se leen en todo el mundo. | cuyas / cuyo / las cuales / quienes | It matches “novelas”, the thing that's owned.
? Por mucho que ___, no vas a convencerla. | insistas / insistes / insistirás / insistir | It's still to come: subjunctive.
== read | Sobre los expertos
Un experto, decía mi profesor, es alguien que ha cometido ya todos los errores posibles en un campo muy pequeño. La definición tiene su gracia, pero encierra una exigencia incómoda: obliga a preguntar a quien nos aconseja no tanto por sus títulos como por sus fracasos.
? ¿Qué defiende el texto? | Que la experiencia se mide también por los errores / Que los títulos garantizan el conocimiento / Que no hay que fiarse de los profesores / Que los expertos se equivocan demasiado | “No tanto por sus títulos como por sus fracasos.”
== listen | En una reunión
Agradezco el esfuerzo que hay detrás de esta propuesta, y no seré yo quien le quite mérito. Ahora bien, me pregunto si no estaremos resolviendo un problema que nadie tiene.
? ¿Qué opina de la propuesta? | Que es innecesaria / Que es excelente / Que necesita más dinero / Que está mal escrita | Empieza con elogios, pero duda que haga falta.

# c2 | Placement C2 | Four quick questions
== grammar | C2
? Se quedó tan tranquilo, como si la cosa no ___ con él. | fuera / va / vaya / iría | “Como si” takes the imperfect subjunctive.
? Cedió en todo, ___ la paz familiar. | en aras de / a costa de / a falta de / so pena de | “En aras de” means for the sake of.
== read | Una reseña
La novela tiene cuatrocientas páginas y una idea. La idea es buena, y el autor, temeroso quizá de que se nos escape, nos la recuerda cada treinta páginas con la amabilidad de una azafata.
? ¿Qué reprocha el crítico? | Que el libro repite demasiado una sola idea / Que la idea no se entiende / Que la novela es demasiado corta / Que el autor es poco amable | Una idea para cuatrocientas páginas, y además recordada una y otra vez.
== listen | Dos vecinas
¿Que si me molesta el piano? No, mujer. A las tres de la tarde, con este calor, no hay cosa que más ilusión me haga que oír veinte veces la misma escala. Dígale al niño que no se corte.
? ¿Qué quiere decir de verdad? | Que el piano le molesta mucho / Que el niño toca muy bien / Que quiere oír otra canción / Que le gustaría aprender a tocar | Es ironía: exagera la ilusión para que se note lo contrario.
`);

export const TESTS = parse(`
# t-a1-a | A1 test | People, home, routines and food
== listen | Un mensaje de Martín
Hola, soy Martín. Tengo trece años y vivo en Quito, en Ecuador.
Vivo con mi madre, mi abuelo y mis dos hermanas. Nuestra casa es pequeña, pero tiene un jardín grande.
Me levanto a las seis y media y voy al colegio en autobús. Las clases terminan a la una.
Por la tarde juego al fútbol con mis amigos. Me gusta mucho la música, pero no me gusta bailar. ¿Y a ti? ¿Qué te gusta?
? Who does Martín live with? | His mother, his grandfather and two sisters / His parents and two brothers / His mother and his grandmother | “Con mi madre, mi abuelo y mis dos hermanas.”
? What is his home like? | A small house with a big garden / A big house with a small garden / A flat near the school | “Es pequeña, pero tiene un jardín grande.”
? When do lessons end? | At 1:00 / At 6:30 / At 2:00 | “Las clases terminan a la una.”
? What doesn't he like? | Dancing / Music / Football | “No me gusta bailar.”
== read | Una habitación libre
Hola, me llamo Nerea y soy estudiante. Vivo en un piso de tres habitaciones, cerca de la universidad. El piso tiene una cocina grande, un baño y un balcón con plantas.
Tu habitación es pequeña, pero tiene mucha luz. Hay una cama, una mesa y dos sillas.
También vive aquí Óscar. Es cocinero, trabaja por la noche y es muy simpático. Tenemos un gato.
El precio es de trescientos euros al mes, con el agua y la luz incluidas.
? What is the room like? | Small and bright / Big and dark / Big and bright | “Es pequeña, pero tiene mucha luz.”
? When does Óscar work? | At night / In the morning / At weekends | “Trabaja por la noche.”
? What is included in the price? | Water and electricity / Food / A table and a computer | “Con el agua y la luz incluidas.”
? Who shouldn't rent this room? | Someone who can't live with cats / Someone who's a student / Someone who likes plants | “Tenemos un gato.”
== speak
> Tengo dos hermanas y un hermano.
> Me levanto a las siete y voy al colegio.
@ ¿Cómo es un día normal para ti? ¿Qué te gusta hacer? = What is a normal day like for you? What do you like doing? | 15 | me levanto/desayuno/voy/estudio/trabajo ; me gusta/me gustan/me encanta/me encantan ; a las/por la/después
= Me levanto a las siete y voy al colegio en autobús. Por la tarde estudio y juego al tenis. Me gusta mucho leer y me gustan los perros.
== write | email | 40-90 | pres | años ; vivo ; familia ; casa/piso ; padre/madre ; hermano/hermana ; gusta/gustan ; colegio/trabajo
You're going to stay with a family. Write them an email. Say who you are, describe your family, and say what you like to eat.
= Hola, familia Rey:
= Me llamo Sam y tengo catorce años. Soy de Canadá y vivo en una casa pequeña con mi padre y mi hermana. Mi padre es alto y muy simpático. En el colegio estudio español y música. Me gusta mucho el pollo con arroz y me gustan las manzanas, pero no me gusta el pescado.
= ¡Hasta luego!
= Sam

# t-a1-b | A1 test | People, home, routines and food
== listen | En la frutería
A: Buenos días. ¿Qué desea?
B: Buenos días. Quiero un kilo de manzanas y medio kilo de tomates.
A: ¿Algo más?
B: Sí. ¿Hay pan?
A: No, lo siento. Aquí no hay pan. Hay una panadería al lado del banco.
B: Muy bien. ¿Cuánto es?
A: Son cuatro euros con cincuenta.
B: Aquí tiene. ¿A qué hora cierran hoy?
A: A las ocho. Mañana es domingo y está cerrado.
B: Gracias. ¡Hasta el lunes!
? What does the customer buy? | Apples and tomatoes / Apples and bread / Tomatoes and bread | “Un kilo de manzanas y medio kilo de tomates.” There's no bread.
? Where is the bakery? | Next to the bank / Next to the school / Opposite the market | “Al lado del banco.”
? How much does it cost? | 4.50 / 4.15 / 14.50 | “Cuatro euros con cincuenta.”
? When is the shop closed? | Tomorrow / Today / Monday | “Mañana es domingo y está cerrado.”
== read | Mi barrio
Vivo en un barrio tranquilo de Montevideo, cerca del mar. En mi calle hay una farmacia, dos cafés y una escuela de baile. No hay metro, pero hay muchos autobuses.
Los sábados por la mañana hay un mercado en la plaza. Mi madre compra verdura y yo compro flores para mi abuela, que vive en el piso de abajo. Después desayunamos en el café de Julio. El café con leche está muy rico y no es caro.
Los domingos mi hermano duerme hasta las doce y yo paseo con mi perra, Luna. Mi casa es pequeña, pero desde mi ventana veo el mar.
? What doesn't the area have? | A metro / A chemist's / Buses | “No hay metro.”
? Who are the flowers for? | Her grandmother / Her mother / Julio | “Compro flores para mi abuela.”
? What does the brother do on Sundays? | He sleeps late / He walks the dog / He works in the café | “Mi hermano duerme hasta las doce.”
? What can the writer see from the window? | The sea / The market / The school | “Desde mi ventana veo el mar.”
== speak
> Mi casa tiene dos habitaciones y un jardín.
> Quiero un bocadillo y un agua, por favor.
@ ¿Dónde vives y con quién? ¿Cómo es tu casa? = Where do you live and who with? What is your home like? | 15 | vivo/vivimos ; con ; casa/piso ; es/tiene/hay
= Vivo en un piso en el centro con mis padres y mi hermano. El piso es pequeño, pero tiene mucha luz. Hay tres habitaciones y una cocina grande.
== write | message | 40-90 | pres | barrio/calle/ciudad ; casa/piso ; hay ; gusta/gustan ; sábado/sábados/domingo/domingos ; amigo/amigos/amiga/amigas ; tarde ; siempre
Write a message to a new classmate. Say where you live, what there is near your home, and what you do at the weekend.
= Hola, Vera. Vivo en una calle tranquila, cerca del centro. Cerca de mi casa hay un parque, una panadería y dos bares. Me gusta mucho mi barrio. Los sábados me levanto tarde y juego al baloncesto con mis amigos. Los domingos siempre comemos con mis abuelos y por la tarde estudio. ¿Y tú? ¿Dónde vives?

# t-a2-a | A2 test | Plans, places and the past
== listen | ¿Qué tal el fin de semana?
A: ¿Qué tal el fin de semana, Rocío?
B: Muy bien. El sábado fui con mi padre a la montaña. Salimos muy temprano, a las seis.
A: ¿Y qué hicisteis?
B: Caminamos cuatro horas y comimos al lado de un lago. El agua estaba helada, pero mi padre se bañó.
A: ¡Qué valiente! ¿Y el domingo?
B: El domingo no hice nada. Me dolían las piernas. ¿Y tú?
A: Yo me quedé en casa. Estaba un poco enfermo. Oye, ¿vas a ir al concierto del viernes?
B: Quiero ir, pero no tengo entrada.
A: Yo tengo dos. Mi hermano no puede ir. ¿Vienes conmigo?
B: ¡Claro! ¿Dónde quedamos?
A: En la puerta del teatro, a las ocho menos cuarto.
? What did Rocío's father do? | He swam in the lake / He stayed at home / He cooked lunch | “El agua estaba helada, pero mi padre se bañó.”
? Why did Rocío do nothing on Sunday? | Her legs hurt / She was ill / It was raining | “Me dolían las piernas.” Her friend was the one who was ill.
? Why is there a spare ticket? | The brother can't go / Rocío bought two / The concert is free | “Mi hermano no puede ir.”
? What time are they meeting? | 7:45 / 8:15 / 8:00 | “A las ocho menos cuarto.”
== read | Dos semanas en un faro
El verano pasado trabajé dos semanas en un faro. Mi tío es el último farero de la isla y necesitaba ayuda para pintar la escalera. Yo no quería ir: no había internet y mis amigos estaban en la playa.
El primer día fue horrible. Subí y bajé ciento veinte escalones diez veces. Pero por la noche mi tío me llevó arriba. Desde allí vimos las luces de los barcos y todas las estrellas. Me contó historias de cuando era joven. Entonces había cinco familias en la isla. Ahora solo vive él.
Poco a poco me gustó más. Por la mañana pintábamos y por la tarde nadábamos. El último día encontré una botella con un papel dentro. Decía: «Gracias por la luz». No tenía nombre.
Este verano voy a volver.
? Why did the writer go? | To help paint the stairs / To study the stars / To be with friends | “Necesitaba ayuda para pintar la escalera.”
? When did things get better? | The first night, at the top / When some friends came / On the last day | “Por la noche mi tío me llevó arriba.”
? How many people live on the island now? | One / Five families / Nobody | “Ahora solo vive él.”
? What is the writer going to do this summer? | Go back / Go to the beach / Paint a boat | “Este verano voy a volver.”
== speak
> Ayer fui al mercado y compré fruta.
> De pequeño vivía en un pueblo muy tranquilo.
@ ¿Qué hiciste el verano pasado y qué vas a hacer este año? = What did you do last summer, and what are you going to do this year? | 20 | fui/hice/visité/viajé/estuve/trabajé/fuimos/pasé/jugué ; voy a/vamos a ; con/en/porque
= El verano pasado fui a la playa con mi familia y visité a mis abuelos. Comimos muy bien y nadé todos los días. Este año voy a trabajar en una tienda y en agosto voy a viajar con mis amigos.
== write | email | 65-130 | pret near | viaje ; primero ; luego/después ; ayer/pasado/pasada ; fui/fuimos ; semana ; juntos/juntas ; puedes/quieres
Write an email to a friend about a trip you went on. Say where you went and what happened. Then say what you're going to do next weekend, and invite them.
= Hola, Leo:
= La semana pasada fui a Toledo con mi clase. Primero visitamos el castillo y luego comimos en una plaza muy bonita. Por la tarde perdí la mochila en el autobús, pero el conductor la encontró. ¡Qué suerte! El viaje fue largo, pero me gustó mucho.
= El próximo sábado voy a ir al mar con mi hermano. Vamos a salir a las nueve y vamos a comer pescado en el puerto. ¿Quieres venir? Podemos ir juntos en tren.
= Un abrazo,
= Sam

# t-a2-b | A2 test | Plans, places and the past
== listen | La panadería de Rosa
Me llamo Rosa y tengo setenta y dos años. De pequeña vivía encima de esta panadería.
Mi padre se levantaba a las tres de la mañana para hacer el pan, y yo lo ayudaba antes de ir al colegio. Todo olía a pan: mi pelo, mi ropa, mis libros.
A los veinte años me fui a Francia y trabajé en un hotel. No me gustaba mucho. Un día mi padre me llamó y me dijo: «Voy a cerrar la panadería». Al día siguiente compré un billete de tren.
Ahora la panadería es de mi nieta. Hace pan con nueces y pan negro. Los vecinos dicen que es más rico que antes. Yo digo que es diferente.
? What did Rosa do before school? | She helped make the bread / She cleaned the hotel / She read her books | “Yo lo ayudaba antes de ir al colegio.”
? Why did she come back from France? | Her father was going to close the bakery / She lost her job / She was ill | “Voy a cerrar la panadería.” The next day she bought a ticket.
? Who has the bakery now? | Her granddaughter / Her father / The neighbours | “Ahora la panadería es de mi nieta.”
? What does Rosa say about the new bread? | It's different / It's better / It's too expensive | “Yo digo que es diferente.” The neighbours say it's better.
== read | Cómo llegar a mi casa
Hola, Inés:
Para llegar a mi casa del pueblo, toma el tren de las nueve y baja en Robledo. Sal de la estación y sigue recto hasta el puente. Allí gira a la derecha y toma el camino del río. A los diez minutos vas a ver una casa blanca con la puerta verde. No es la mía. La mía es la siguiente, más pequeña y más vieja.
La llave está debajo de la planta grande. Abre la puerta despacio, porque el gato siempre quiere salir. En la cocina hay pan, queso y fruta. Come algo y descansa.
Yo voy a llegar a las dos, porque primero voy al mercado. Por la tarde podemos nadar. El año pasado fuimos en mayo y el agua estaba helada, pero en julio está perfecta.
Si tienes algún problema, llama a mi vecina Concha. Su casa es la de la puerta verde.
Un abrazo,
Teo
? Which house is Teo's? | The one after the house with the green door / The one with the green door / The first one after the station | “La mía es la siguiente, más pequeña y más vieja.”
? Why should Inés open the door slowly? | The cat may get out / The door is broken / A neighbour is asleep | “El gato siempre quiere salir.”
? What is Teo doing before two o'clock? | Going to the market / Swimming / Working at the station | “Primero voy al mercado.”
? Who lives behind the green door? | Concha / Teo / Nobody | “Su casa es la de la puerta verde.”
== speak
> Gira a la izquierda y sigue hasta la plaza.
> El sábado voy a cenar con mis primos.
@ ¿Cómo era tu vida cuando tenías ocho años? ¿En qué es diferente ahora? = What was your life like when you were eight? How is it different now? | 20 | era/tenía/vivía/jugaba/iba/me gustaba/estudiaba ; ahora ; más/menos/diferente/antes/pero
= Cuando tenía ocho años vivía en un pueblo y jugaba en la calle todos los días. Mi colegio era muy pequeño. Ahora vivo en una ciudad y tengo menos tiempo, pero tengo más amigos.
== write | blog | 65-130 | imp pres | antes ; ahora ; barrio/pueblo/ciudad/calle ; vecin* ; jug* ; tranquil* ; a menudo/siempre ; más/menos
Write a blog post about your street, your town or your school: what it was like before, and what it's like now.
= Mi calle, antes y ahora
= Cuando era pequeño, mi calle era muy tranquila. Había una tienda de juguetes y un bar con tres mesas. Los vecinos hablaban en la puerta y nosotros jugábamos al fútbol hasta la noche. A menudo rompíamos una ventana.
= Ahora hay más coches y menos niños. La tienda es un supermercado y el bar tiene veinte mesas. No es mejor ni peor, pero es más ruidosa. ¿Y tu calle? ¿Cómo era antes?

# t-b1-a | B1 test | Stories, experiences, advice and plans
== listen | En bicicleta con Trufa
A: Hoy hablamos con Olmo Vidal, que ha cruzado el país en bicicleta con su perra. Olmo, ¿de quién fue la idea?
B: De la perra. No, en serio: yo había perdido el trabajo y llevaba un mes sin salir de casa. Un día me di cuenta de que Trufa engordaba por mi culpa. Compré un remolque y nos fuimos.
A: ¿Sin entrenar?
B: Sin nada. El primer día hicimos doce kilómetros y pensé que me moría.
A: ¿Cuál ha sido el peor momento?
B: Una noche, cerca de Soria. Llovía, yo dormía en la tienda y de pronto oí que alguien abría la mochila. Salí con la linterna, muy asustado. Era una vaca. Se había comido el mapa.
A: ¿Y el mejor?
B: La gente. En un pueblo pregunté dónde podía comprar pan y acabé cenando con una familia de once personas.
A: ¿Qué les recomiendas a otros viajeros?
B: Que no esperen a estar en forma. Y que lleven dos mapas.
A: ¿Próximo viaje?
B: Cuando ahorre un poco, iremos a Portugal.
? ¿Por qué empezó el viaje? | Porque no tenía trabajo y casi no salía / Porque quería ganar una carrera / Porque se lo pidió un amigo | “Había perdido el trabajo y llevaba un mes sin salir de casa.”
? ¿Qué pasó cerca de Soria? | Una vaca se comió el mapa / Le robaron la mochila / Se perdió la perra | “Era una vaca. Se había comido el mapa.”
? ¿Qué aconseja a otros viajeros? | Que salgan aunque no estén en forma / Que entrenen antes / Que viajen en grupo | “Que no esperen a estar en forma.”
? ¿De qué depende el próximo viaje? | De que ahorre dinero / De que haga buen tiempo / De que encuentre trabajo | “Cuando ahorre un poco, iremos a Portugal.”
== read | Una biblioteca sin libros
En el barrio de La Ribera hay una biblioteca sin libros. En sus estanterías hay taladros, tiendas de campaña, una máquina para hacer helado y hasta un disfraz de oso. Cualquier vecino puede llevarse lo que necesite durante una semana. Solo tiene que pagar veinte euros al año y devolverlo limpio.
La idea fue de Marina Gálvez, una arquitecta de treinta y cuatro años. «Quería colgar un cuadro y no tenía taladro», cuenta. «Mi vecino tampoco. En la tienda costaba sesenta euros, y pensé: ¿para usarlo una vez?».
Marina habló con otros vecinos y entre todos llenaron un garaje. Al principio venían solo los amigos. Ahora hay más de trescientos socios y han tenido que mudarse a un local más grande.
No todo ha sido fácil. Algunas cosas vuelven rotas y otras no vuelven. Por eso han abierto un taller los sábados, donde un electricista jubilado enseña a reparar aparatos. «Es lo que más éxito tiene», dice Marina. «La gente viene por una tostadora y se queda toda la mañana».
¿Y el futuro? Si el ayuntamiento les da permiso, abrirán otra biblioteca en la estación. Marina espera que la idea llegue a otras ciudades. De momento, alguien tiene que devolver el oso: lo necesitan para una fiesta el viernes.
? ¿Qué se puede hacer en esta biblioteca? | Pedir objetos prestados / Comprar cosas usadas / Leer libros raros | “Cualquier vecino puede llevarse lo que necesite durante una semana.”
? ¿Cómo nació la idea? | Marina necesitaba algo que iba a usar una sola vez / Un electricista se jubiló / El ayuntamiento tenía un local vacío | “¿Para usarlo una vez?”, pensó al ver el precio del taladro.
? ¿Por qué abrieron el taller? | Porque algunas cosas volvían rotas / Porque faltaban socios / Porque el garaje era pequeño | “Algunas cosas vuelven rotas. Por eso han abierto un taller.”
? ¿Qué hace falta para abrir otra biblioteca? | Un permiso / Trescientos socios más / Un disfraz | “Si el ayuntamiento les da permiso.”
== speak
> Cuando llegamos, la tienda ya había cerrado.
> Te recomiendo que hables con tu profesor.
@ Habla de un problema de tu barrio o de tu colegio. ¿Qué recomiendas? = Talk about a problem in your area or at your school. What do you recommend? | 35 | hay/problema/falta/no tenemos ; recomiendo/es importante/espero/quiero/deberían/debería/podríamos/podemos ; porque/por eso/así que ; si/cuando/además/también
= En mi colegio hay un problema: el comedor es muy pequeño y siempre hay mucho ruido. Por eso muchos alumnos comen en diez minutos. Es importante que tengamos más tiempo. Recomiendo que cada curso coma a una hora diferente. Si hacemos eso, el comedor estará más tranquilo.
== write | email | 100-180 | pret perf sub | experiencia ; aprend* ; recomiendo/aconsejo ; al principio ; por fin/al final ; todavía/ya ; preocup* ; reto ; me di cuenta/te das cuenta
A friend wants to do something you've done before, such as a course, a trip or a sport. Write an email. Say what you've done, what happened to you, and give advice.
= Hola, Dani:
= ¡Qué bien que quieras aprender a escalar! Yo empecé hace un año y ha sido una experiencia increíble, aunque al principio fue difícil.
= El primer día subí tres metros y me quedé quieto. No podía bajar. Mi profesora habló conmigo diez minutos hasta que me di cuenta de que solo tenía miedo de mirar abajo. Desde entonces he aprendido mucho, y ya he subido paredes de veinte metros.
= Te aconsejo que vayas con alguien que tenga experiencia y que no compres nada todavía. Es mejor que alquiles los zapatos. Y no te preocupes si no llegas arriba: nadie llega el primer día.
= Cuando vengas en verano, iremos juntos. ¡Es un reto!
= Un abrazo,
= Julia

# t-b1-b | B1 test | Stories, experiences, advice and plans
== listen | Tres mensajes de Irene
Hola, Nico, soy Irene. Son las cinco y todavía estoy en el aeropuerto. El vuelo tenía que salir a las tres, pero han encontrado un problema en una puerta y nos han bajado del avión. No te preocupes y no me esperes para cenar.
Nico, soy yo otra vez. Buenas noticias: saldremos a las siete. Malas noticias: he perdido la chaqueta azul, la tuya. La dejé en una silla mientras compraba agua y, cuando volví, alguien se la había llevado. Lo siento muchísimo. Si la encuentran, me llamarán.
Último mensaje, te lo prometo. ¡Tengo la chaqueta! La había cogido una señora por error, porque la suya era igual. Nos hemos reído mucho y, además, resulta que vive en tu calle. Vamos a compartir el taxi, así que llegaré antes de las once. ¿Queda algo de tortilla?
? ¿Por qué sale tarde el avión? | Por un problema en una puerta / Por el mal tiempo / Porque falta una pasajera | “Han encontrado un problema en una puerta.”
? ¿De quién es la chaqueta? | De Nico / De Irene / De la señora | “He perdido la chaqueta azul, la tuya.”
? ¿Qué había pasado con la chaqueta? | Alguien la había cogido por error / Irene la había dejado en el avión / Se la habían robado | “La había cogido una señora por error, porque la suya era igual.”
? ¿Qué quiere Irene al llegar? | Cenar algo / Ir en taxi / Comprar otra chaqueta | “¿Queda algo de tortilla?”
== read | Nueve alumnos
Cuando nací, en Valdeluna había dos escuelas. Cuando cumplí once años no quedaba ninguna, y cada mañana viajábamos cuarenta minutos en autobús hasta Cerezo. Allí nos llamaban «los dormidos», porque llegábamos con la marca de la ventana en la cara.
Hace dos años volví al pueblo. Había estudiado Magisterio y había trabajado en una ciudad donde no conocía ni a mi vecino. El alcalde me dijo: «Si consigues ocho niños, abrimos la escuela». Yo solo conocía a tres.
Escribí a familias de todo el país. Les conté la verdad: que aquí hace mucho frío, que el médico viene los martes y que no hay cine. También les conté que las casas son baratas y que los niños van solos a todas partes. Contestaron sesenta. Vinieron cuatro.
La escuela abrió en septiembre con nueve alumnos. No todo funciona. Una de las familias no se ha acostumbrado al invierno y seguramente se irá en junio. Pero la semana pasada nació un niño, el primero en once años, y el pueblo entero salió a la calle.
A los maestros jóvenes les aconsejo que no vengan buscando tranquilidad. En una ciudad nadie sabe a qué hora te levantas. Aquí, si un día no enciendo la luz a las siete, a las siete y cinco llaman a la puerta para preguntar si estoy bien.
? ¿Por qué los llamaban «los dormidos»? | Porque hacían un viaje largo cada mañana / Porque eran malos estudiantes / Porque nunca iban a clase | Dormían contra la ventana del autobús: “con la marca de la ventana en la cara”.
? ¿Qué condición puso el alcalde? | Que hubiera al menos ocho niños / Que vinieran sesenta familias / Que el maestro pagara la escuela | “Si consigues ocho niños, abrimos la escuela.”
? ¿Qué contó en sus cartas? | Lo bueno y lo malo del pueblo / Solo lo bueno / Que pronto habría un cine | “Les conté la verdad”: el frío, y también las casas baratas.
? ¿Qué quiere decir el último párrafo? | Que en el pueblo todos están pendientes de todos / Que en el pueblo hay mucho ruido / Que se levanta demasiado tarde | Si no enciende la luz, los vecinos van a preguntar si está bien.
== speak
> Nunca había visto una playa tan bonita.
> Cuando tenga vacaciones, iré a visitarte.
@ ¿Prefieres vivir en una ciudad grande o en un pueblo? ¿Dónde vivirás dentro de diez años? = Would you rather live in a big city or a village? Where will you live in ten years' time? | 35 | prefiero/me gusta/me gustaría ; porque/ya que/por eso ; ciudad/pueblo ; viviré/será/tendré/seré/estaré/trabajaré/voy a/iré
= Prefiero vivir en una ciudad porque hay más cosas que hacer y puedo ir en metro a todas partes. En un pueblo echaría de menos el cine. Dentro de diez años viviré en Sevilla y trabajaré en un hospital. Si tengo dinero, compraré una casa pequeña en el campo para los fines de semana.
== write | story | 100-180 | imp pret plup | de pronto/de repente ; mientras ; al principio ; por fin/al final ; ruido ; oscur* ; asustad* ; llave* ; di cuenta/dio cuenta
Write a story that ends with this sentence: “Desde aquel día, nunca salgo sin llaves.”
= Era domingo y llovía. Mis padres se habían ido a comer con mis tíos y yo estaba en casa, en pijama. Al principio todo iba bien: leía un libro mientras el gato dormía en mi cama.
= De pronto oí un ruido en la escalera. Abrí la puerta y miré. Estaba oscuro y no había nadie. Entonces el gato salió corriendo entre mis pies. Fui detrás de él y, en ese momento, la puerta se cerró.
= Me di cuenta de que había dejado las llaves en la mesa. Y el móvil. Y los zapatos. Me senté en la escalera, con el gato y con mucho frío. Un vecino me dio una manta y unas zapatillas enormes. Por fin, a las seis, llegaron mis padres. Mi madre no podía hablar de la risa.
= Desde aquel día, nunca salgo sin llaves.

# t-b2-a | B2 test | Opinions, what-ifs, news and chances
== listen | Siete pisos de doce
A: En mi edificio hay doce pisos. Siete se alquilan a turistas. ¿Cuántos vecinos cree que vienen a las reuniones?
B: Supongo que cinco.
A: Dos. Mi mujer y yo.
B: Entiendo el problema, pero no creo que la solución sea prohibirlos. Yo tengo un piso pequeño que heredé de mi tía y lo alquilo en verano. Si no pudiera hacerlo, tendría que venderlo.
A: Y quizá lo compraría una familia.
B: O una empresa que ya tiene otros cuarenta. Ese es el argumento que nadie quiere oír. No es lo mismo una persona con un piso que una empresa con un barrio.
A: En eso estamos de acuerdo. De hecho, la asociación ha pedido al ayuntamiento que distinga entre unos y otros.
B: ¿Y qué contestó?
A: Que lo estudiaría. Nos lo dijo en marzo.
B: Mire, yo aceptaría un límite: noventa días al año, por ejemplo. Y pagar más. Lo que no me parece justo es que se nos trate a todos como si fuéramos culpables.
A: Si lo hubieran hecho hace diez años, yo todavía tendría vecinos. Ahora tengo maletas. A las cuatro de la mañana, por la escalera.
? ¿Por qué alquila B el piso? | Porque así puede conservarlo / Porque vive en otra ciudad / Porque se lo pidió una empresa | “Si no pudiera hacerlo, tendría que venderlo.”
? ¿Qué distinción hace B? | Entre un particular y una empresa / Entre los turistas y los vecinos / Entre el verano y el invierno | “No es lo mismo una persona con un piso que una empresa con un barrio.”
? ¿Qué respondió el ayuntamiento? | Que lo estudiaría / Que lo prohibiría / Que pondría un límite de noventa días | “Que lo estudiaría. Nos lo dijo en marzo.”
? ¿Qué quiere decir «ahora tengo maletas»? | Que los turistas han ocupado el lugar de los vecinos / Que A se va a mudar / Que alguien olvidó su equipaje | Oye las maletas de los turistas por la escalera.
== read | Un trato con mis alumnos
Hace tres años dejé de poner notas. No es que me volviera moderno: me cansé. Cada vez que devolvía un examen, mis alumnos miraban el número y guardaban la hoja sin leer ni una de las correcciones que me habían costado el domingo.
Así que propuse un trato. Devolvería los trabajos sin nota, solo con comentarios, y al final de cada trimestre cada alumno escribiría qué había aprendido y qué nota creía merecer. Después hablaríamos.
Los padres fueron los primeros en protestar. Dudaban que sus hijos fueran a estudiar sin la amenaza del suspenso, y uno me preguntó, muy serio, si pensaba cobrar también según lo que yo creyera merecer. Le dije que me parecía una idea excelente.
¿Qué ha pasado desde entonces? Los comentarios se leen, sí. Se discuten, incluso. Pero también he descubierto que el sistema pone nerviosos a los mejores. «Dígame solo si está bien», me pidió una chica a la que nunca había visto dudar. Sin el número no sabía quién era.
Lo que no esperaba era lo de las notas finales. Creía que todos se pondrían un diez. Casi ninguno lo hace. La mayoría se puntúa por debajo de lo que yo le habría puesto, y las conversaciones más difíciles no han sido para bajar una nota, sino para convencer a alguien de que merecía más.
No sé si es mejor método. Es más lento, y el año que viene quizá me lo prohíban. Pero ya no paso los domingos escribiendo para nadie.
? ¿Por qué dejó de poner notas? | Porque nadie leía sus correcciones / Porque se lo pidieron los padres / Porque quería trabajar menos | “Miraban el número y guardaban la hoja sin leer.”
? ¿Qué tono tiene la respuesta al padre? | De humor / De enfado / De tristeza | El padre pregunta con ironía y el profesor le sigue la broma.
? ¿Qué descubrió sobre los mejores alumnos? | Que necesitaban el número para sentirse seguros / Que no leían los comentarios / Que siempre se ponían un diez | “Sin el número no sabía quién era.”
? ¿Qué le sorprendió de las notas finales? | Que muchos se valoraran por debajo / Que todos se pusieran un diez / Que nadie quisiera hablar | “La mayoría se puntúa por debajo de lo que yo le habría puesto.”
== speak
> Si tuviera que elegir, me quedaría con la segunda opción.
> No creo que hayan dicho toda la verdad.
@ ¿Deberían prohibirse los coches en el centro de las ciudades? Da tu opinión, un argumento en contra y una propuesta. = Should cars be banned from city centres? Give your opinion, an argument against it and a proposal. | 50 | creo/opino/en mi opinión/me parece/pienso ; sin embargo/aunque/es verdad que/por otro lado/hay quien ; si/propongo/propondría/podría/podrían/se podría/podríamos ; porque/ya que/además
= En mi opinión, deberían prohibirse los coches en el centro, porque el aire está sucio y las calles son peligrosas para los niños. Es verdad que algunas personas mayores no pueden caminar mucho y necesitan el coche. Sin embargo, se podría permitir la entrada a taxis y ambulancias. Si hubiera autobuses pequeños y gratuitos cada cinco minutos, casi nadie echaría de menos el coche.
== write | article | 140-230 | sub cond | acuerdo ; ventaja* ; inconveniente* ; sin embargo ; según ; encuesta* ; dud* ; argumento* ; por un lado ; en su lugar/en tu lugar
Your school newspaper asks: “Should pupils choose their own marks?” Write an article with your opinion. Say what would happen, and answer someone who disagrees.
= ¿Y si la nota la pusieras tú?
= Cuando mi profesora de Historia nos propuso elegir nuestra propia nota, todos nos reímos. Luego nos callamos. Era más difícil de lo que parecía.
= Por un lado, la idea tiene ventajas. Si cada uno tuviera que explicar qué ha aprendido, leeríamos los comentarios con más atención. Dejaríamos de estudiar para el examen y estudiaríamos, quizá, para saber algo.
= Hay quien piensa que todos se pondrían un diez. No creo que sea verdad. Según una encuesta que hicimos en clase, la mitad se pondría menos de lo que tiene ahora. El inconveniente es otro: los alumnos más inseguros saldrían perdiendo.
= Por eso no estoy de acuerdo con quienes quieren cambiarlo todo de golpe. Me parece mejor que la nota se decida entre dos, el alumno y el profesor, después de una conversación. Sería más lento, sin embargo, y dudo que los centros tengan tanto tiempo. Pero una nota que entiendes te ayuda. Una que solo recibes, no.

# t-b2-b | B2 test | Opinions, what-ifs, news and chances
== listen | El cuadro del comedor
A: Su abuela tenía un cuadro en el comedor y nadie le hacía caso.
B: Nadie. Estaba encima de la tele. De niño le tiré un balón y mi abuela dijo: «Menos mal que no ha dado en la lámpara».
A: ¿Cuándo supieron que valía dinero?
B: Cuando murió, vino un señor a llevarse los muebles. Me ofreció cincuenta euros por todo, y me pidió que le regalara el cuadro. Se lo habría dado, pero insistió tanto que me pareció raro.
A: Y lo llevó a analizar.
B: Primero me dijeron que era una copia. Lo guardé en el garaje dos años. Luego vino al pueblo una restauradora, lo vio por casualidad y se quedó blanca.
A: ¿Qué piensa hacer con él?
B: Ya está hecho. Se lo hemos dado al museo de la provincia.
A: ¿Dado? ¿Sin cobrar?
B: Mi hermana dice que estoy loco. Puede ser. Pero si lo hubiéramos vendido, ahora estaría en una caja fuerte, y mi abuela lo tenía para que lo viera la gente que venía a comer. El museo nos ha prometido una cosa: al lado pondrán una foto del comedor. Con la tele y todo.
? ¿Por qué sospechó que el cuadro tenía valor? | Porque el hombre insistió demasiado / Porque estaba firmado / Porque se lo había dicho su abuela | “Insistió tanto que me pareció raro.”
? ¿Qué le dijeron al principio? | Que era una copia / Que era robado / Que estaba roto | “Primero me dijeron que era una copia.”
? ¿Por qué no lo vendió? | Porque quería que la gente pudiera verlo / Porque nadie lo quería comprar / Porque su hermana se opuso | Vendido “estaría en una caja fuerte”, y su abuela lo tenía a la vista de todos.
? ¿Qué habrá al lado del cuadro? | Una foto del comedor / El nombre de la restauradora / La lámpara de la abuela | “Al lado pondrán una foto del comedor.”
== read | El pueblo que apagó las farolas
El municipio de Peñas Altas, de 640 habitantes, apagó ayer todas sus farolas a las once de la noche y no las volverá a encender hasta las seis de la mañana. La medida, que se mantendrá durante un año, fue aprobada en septiembre por cuatro votos a favor y tres en contra.
Según el ayuntamiento, el objetivo es doble: ahorrar unos 30.000 euros y recuperar un cielo que los vecinos mayores recuerdan y los jóvenes no han visto nunca. «Teníamos la Vía Láctea encima y no lo sabíamos», declaró la alcaldesa, Eulalia Rey.
No todos lo celebran. Un grupo de comerciantes ha recogido firmas porque teme que aumenten los robos. Su portavoz aseguró que dos personas se habían caído ya durante las pruebas del verano. El ayuntamiento reconoce una de las caídas, pero sostiene que ocurrió a las siete de la tarde, «con el sol fuera».
También hay quien ha visto una oportunidad. El único hotel del pueblo, que en noviembre solía cerrar, ha recibido reservas de aficionados a la astronomía hasta marzo. Su dueño, que había protestado contra la medida, admite que quizá se precipitó.
Los expertos consultados por este periódico piden prudencia. Explican que habría que esperar, al menos, seis meses para sacar conclusiones.
Anoche, a las once y un minuto, unas cincuenta personas salieron a la plaza. Durante un rato nadie dijo nada. Luego, según varios testigos, un niño preguntó si todo eso estaba siempre allí.
? ¿Qué dato se puede comprobar? | La medida se aprobó por un voto de diferencia / Los robos van a aumentar / El pueblo será más feliz | “Cuatro votos a favor y tres en contra.” Lo demás son temores u opiniones.
? ¿En qué no coinciden los comerciantes y el ayuntamiento? | En las caídas del verano / En el dinero que se ahorra / En la hora a la que se apaga la luz | Unos hablan de dos caídas; el otro reconoce una, y de día.
? ¿Por qué ha cambiado de opinión el dueño del hotel? | Porque tiene más clientes / Porque le gusta la astronomía / Porque lo convenció la alcaldesa | “Ha recibido reservas de aficionados a la astronomía hasta marzo.”
? ¿Qué efecto busca el final? | Mostrar el asombro ante el cielo / Criticar a los niños / Demostrar que la medida fracasó | El niño ve las estrellas por primera vez.
== speak
> Si lo hubiéramos sabido antes, habríamos actuado de otra manera.
> La portavoz declaró que se tomarían medidas.
@ Imagina que puedes cambiar una sola ley. ¿Cuál cambiarías y qué pasaría? = Imagine you can change just one law. Which would you change, and what would happen? | 50 | si ; cambiaría/haría/pondría/prohibiría/obligaría/daría/quitaría/bajaría/subiría ; porque/ya que/así/por eso ; aunque/sin embargo/pero/quizá
= Si pudiera cambiar una sola ley, haría gratuito el transporte público para todos. La gente dejaría el coche en casa y el aire sería más limpio, sobre todo en invierno. Además, quien gana menos dinero ahorraría cada mes. Es verdad que habría que pagarlo entre todos, y quizá subirían algunos impuestos. Sin embargo, creo que valdría la pena, porque también gastaríamos menos en carreteras y en hospitales.
== write | article | 140-230 | pret isub | noticia ; testig* ; ayuntamiento ; declar* ; medida* ; portavoz ; afectad* ; según ; exig* ; sin embargo
Write a news report about a decision that has divided a town. Say what was decided, what each side said, and what happens next.
= El último cine de Montoro será un aparcamiento
= El ayuntamiento de Montoro aprobó anoche el proyecto para convertir el cine Avenida en un aparcamiento de ochenta plazas. La votación terminó con dos votos de diferencia y con gritos en la sala.
= Según el portavoz del gobierno local, el edificio llevaba seis años cerrado y arreglarlo costaría más que construir uno nuevo. «Ojalá tuviéramos ese dinero», declaró. Añadió que los comerciantes habían pedido que se facilitara el acceso al centro.
= Los vecinos lo ven de otra manera. Más de doscientos se reunieron en la puerta del cine y exigieron que se hiciera una consulta. Una testigo contó que un hombre mayor subió a la antigua taquilla y repartió entradas de papel, hechas a mano, para una película que no existe.
= La policía pidió a los asistentes que se marcharan a medianoche. No hubo incidentes.
= Las obras empezarán en mayo. Sin embargo, la asociación de afectados ha anunciado que llevará el caso a los tribunales.

# t-c1-a | C1 test | Nuance, argument and natural speech
== listen | Por cómo escriben los conoceréis
A: Usted identifica a personas por cómo escriben. ¿No es un poco inquietante?
B: Inquietante sería que acertara siempre. Lo que hacemos es comparar hábitos. Todos tenemos manías: quien nunca abre un signo de interrogación, quien pone dos espacios después del punto porque aprendió con máquina de escribir.
A: Pero esas cosas se pueden imitar.
B: Se imitan las llamativas. Las que no se imitan son las que el propio autor desconoce. Nadie sabe cuántas veces usa la palabra «pues» ni dónde coloca los adverbios. Ahí es donde miramos.
A: ¿Ha ayudado a condenar a alguien?
B: Prefiero contarle un caso en que ocurrió lo contrario. A un chico lo acusaban de haber enviado unas amenazas anónimas. Yo comparé los textos y había algo que no encajaba: el autor de las amenazas usaba el punto y coma de maravilla, y el chico, con perdón, no había puesto una coma en su vida.
A: ¿Quién había sido?
B: Eso no me correspondía a mí. Yo solo dije que era muy poco probable que fuera él. De ahí que insista siempre en lo mismo: no señalamos culpables, medimos probabilidades. Aunque en las series quede mucho más emocionante.
A: ¿Y ahora que muchos textos los escribe una máquina?
B: Ahora me temo que vamos a echar de menos las faltas de ortografía.
? ¿Qué rasgos le interesan más? | Los que el autor no sabe que tiene / Los más llamativos / Las faltas más graves | “Las que no se imitan son las que el propio autor desconoce.”
? ¿Qué descartaba al chico? | El anónimo tenía una precisión que él no tenía / Había un testigo a su favor / Escribía con máquina | El autor dominaba el punto y coma; el chico no usaba ni la coma.
? ¿Cómo define su trabajo? | Como un cálculo de probabilidades / Como una búsqueda de culpables / Como una forma de arte | “No señalamos culpables, medimos probabilidades.”
? ¿Qué sugiere la última respuesta? | Que nuestros errores nos hacían reconocibles / Que las máquinas escriben mal / Que la ortografía ya no importa | Una máquina no tiene manías propias que permitan identificar a nadie.
== read | El acento de los demás
De mi acento me enteré a los diecinueve años, al bajar de un autobús en la capital. Hasta entonces yo hablaba, sin más; los que tenían acento eran los otros, los de la televisión. Pedí un café y el camarero sonrió. «Qué gracia», dijo. No había contado ningún chiste.
Conviene recordar algo que los lingüistas repiten sin demasiado éxito: no existe nadie que hable sin acento, del mismo modo que no existe nadie que esté en ninguna parte. Lo que existe son acentos que mandan y acentos que hacen gracia. La diferencia no la marca la boca, sino la cartera. Durante siglos, la manera de hablar de quienes tenían el dinero y las imprentas se llamó «lengua», y la de los demás se llamó «habla», «deje», «cantar».
Lo más curioso es lo deprisa que se aprende la lección. En tres meses yo tenía dos voces. Una, para el alquiler, el médico y las entrevistas. Otra, para llamar a casa los domingos. Mi madre notaba enseguida si me equivocaba de voz: «¿Estás con gente?», preguntaba.
No quisiera que esto se leyera como una queja. A esa segunda voz le debo trabajos, amistades y hasta un premio de teatro. Pero cada vez que oigo a un joven de mi tierra pronunciar todas las eses en una entrevista, como quien se pone un traje prestado, reconozco el cansancio. Nadie le ha pedido que lo haga. Ahí reside precisamente la eficacia del asunto.
El año pasado me invitaron a dar una charla en mi pueblo. Preparé los papeles, subí al estrado, dije «buenas tardes» y, en la primera fila, una señora le susurró a otra: «Mira cómo habla. Qué fino».
No me reconocieron hasta que me reí.
? ¿Qué descubrió al pedir el café? | Que su manera de hablar llamaba la atención / Que era una persona graciosa / Que el camarero era de su pueblo | “«Qué gracia», dijo. No había contado ningún chiste.”
? ¿Qué significa que la diferencia la marca «la cartera»? | Que el prestigio de un acento depende del poder / Que aprender a hablar cuesta dinero / Que los ricos pronuncian mejor | “La manera de hablar de quienes tenían el dinero y las imprentas se llamó «lengua».”
? ¿En qué consiste «la eficacia del asunto»? | En que la gente se corrige sin que nadie se lo ordene / En que las entrevistas son cortas / En que los trajes prestados sientan bien | “Nadie le ha pedido que lo haga.”
? ¿Qué paradoja cuenta el final? | En su propio pueblo suena como alguien de fuera / Nadie entendió la charla / Su madre no fue a verlo | “Mira cómo habla. Qué fino.” No lo reconocen por la voz, sino por la risa.
== speak
> Por mucho que insistan, no pienso cambiar de opinión.
> Es una cuestión cuyas consecuencias todavía desconocemos.
@ ¿Es posible ser objetivo al contar una noticia? Defiende tu postura y responde a quien piense lo contrario. = Can anyone be objective when reporting news? Defend your position, and answer someone who disagrees. | 70 | a mi juicio/en mi opinión/considero/sostengo/creo/diría ; en primer lugar/para empezar/por un lado/por una parte/ante todo ; no obstante/sin embargo/ahora bien/aunque/si bien ; en definitiva/en conclusión/por consiguiente/en última instancia/en resumen
= A mi juicio, nadie es completamente objetivo, y convendría reconocerlo. En primer lugar, porque elegir qué se cuenta y qué se calla ya es una decisión. Además, las palabras pesan: no es lo mismo «protesta» que «disturbio». Hay quien dirá que entonces todo vale. No obstante, creo que se equivoca: que la objetividad sea imposible no significa que dé igual intentarlo. Un periodista puede contrastar los datos, citar las fuentes y corregir sus errores en público. En definitiva, no pido noticias sin punto de vista, sino noticias que no lo escondan.
== write | essay | 170-270 | sub | no obstante ; por consiguiente ; foment* ; alcance ; desment*/desmient* ; falta de ; cabe destacar ; en última instancia ; abord* ; a mi juicio
“There's no point learning languages now that machines translate everything.” Write an essay that takes a position and deals with the best argument against it.
= ¿Para qué aprender idiomas?
= La pregunta parecía absurda hace veinte años. Hoy, con un traductor en cada bolsillo, merece que la abordemos en serio.
= Es indudable que las máquinas resuelven mucho. Quien viaja puede leer un menú, pedir un médico o entender un contrato sin haber abierto una gramática. Negarlo sería ridículo, y los hechos lo desmentirían cada día.
= No obstante, traducir y hablar no son la misma cosa. Cabe destacar que casi nadie se enamora, discute o consuela a un amigo a través de una pantalla. Aunque la frase llegue perfecta, llega tarde y llega sola: falta el gesto, la duda, la broma que se te ocurre a medias. A mi juicio, un idioma no es solo una herramienta para decir lo que ya pensábamos, sino un lugar desde el que se piensa otra cosa.
= El mejor argumento en contra es el del tiempo. Aprender una lengua exige años que podrían dedicarse a la medicina o a la música. Es cierto, y no creo que todo el mundo deba hacerlo. Por consiguiente, no propongo obligar, sino fomentar.
= En última instancia, la pregunta no es si la máquina traduce bien, sino si queremos que alguien, aunque sea una máquina, esté siempre en medio.

# t-c1-b | C1 test | Nuance, argument and natural speech
== listen | La casa del abuelo
A: A ver, vamos al grano. ¿La vendemos o no la vendemos?
B: Para el carro. Acabamos de llegar y todavía no has abierto ni una ventana.
A: Es que te conozco. Tú empiezas abriendo ventanas y acabas poniendo cortinas.
B: ¿Y qué tendría de malo? Llevamos quince años diciendo que vamos a arreglarla.
A: Quince años pagando el tejado, querrás decir. Que pago yo, por cierto.
B: Ya salió el tejado.
A: No es un reproche. Es un tejado.
B: Mira, Julio. Yo sé que a ti te viene mal, y no te pido que pongas un euro más. Te pido un verano. Si en septiembre seguimos viniendo dos veces contadas, la vendemos y no se hable más.
A: Eso dijiste en el bautizo de Nora, y Nora ya conduce.
B: Esta vez lo firmo donde quieras.
A: ¿Y quién va a venir, si puede saberse?
B: De momento, yo. Me han reducido la jornada.
A: ¿Cómo? ¿Y por qué no me lo has dicho antes?
B: Porque íbamos al grano.
A: Anda, abre la ventana.
? ¿Qué teme A al ver a B abrir ventanas? | Que vuelva a encariñarse con la casa / Que rompa algo / Que entre frío | “Empiezas abriendo ventanas y acabas poniendo cortinas.”
? ¿Qué propone B? | Probar un verano antes de decidir / Pagar el tejado a medias / Alquilar la casa | “Te pido un verano.” En septiembre decidirán.
? ¿Qué quiere decir A con «Nora ya conduce»? | Que B prometió lo mismo hace muchos años / Que Nora puede traerlos en coche / Que Nora quiere la casa | Lo dijo cuando Nora era un bebé.
? ¿Qué indica «anda, abre la ventana»? | Que A cede / Que A se marcha / Que A sigue enfadado | Era justo lo que no quería que hiciera al principio.
== read | El mapa miente con educación
Todo mapa miente, y el bueno miente con educación. No puede hacer otra cosa: para que una ciudad quepa en el bolsillo hay que suprimir casi toda la ciudad. El cartógrafo, como el novelista, trabaja con la goma de borrar.
De niño me fascinaba uno que colgaba en la consulta del médico. Las carreteras eran rojas y los pueblos, puntos. El mío no salía. Pregunté por qué y el médico, que tenía prisa y sentido del humor, me contestó: «Porque estáis todos sanos». Tardé años en comprender que la respuesta no era mala. En un mapa figura lo que a alguien le interesa encontrar.
Un plano de metro, sin ir más lejos, es una falsedad admirable. Las distancias son mentira, las curvas son mentira, y precisamente por eso lo entiende cualquiera. A quien viaja bajo tierra no le importa dónde está, sino cuántas paradas faltan. Se ha sacrificado la verdad en favor de la utilidad, y nadie protesta.
El problema empieza cuando olvidamos que alguien sostuvo la goma. Las aplicaciones que hoy nos guían parecen ventanas, no dibujos. Sin embargo, también eligen: el café que paga sale; el que no paga, habrá que encontrarlo con la nariz. Hay barrios enteros que quedan convertidos en lo que hay entre dos sitios.
No propongo volver al papel, que se rompía siempre por el pliegue donde estaba nuestro hotel. Propongo, de vez en cuando, hacer la pregunta del niño en la consulta. ¿Por qué no sale mi pueblo? Quien se acostumbra a preguntar qué falta en un mapa acaba preguntándolo también de un periódico, de un libro de historia, de una fotografía de familia.
? ¿Por qué compara al cartógrafo con el novelista? | Porque los dos eligen qué suprimir / Porque los dos inventan lugares / Porque los dos escriben a mano | “Trabaja con la goma de borrar.”
? ¿Qué aprendió de la respuesta del médico? | Que un mapa muestra lo que le interesa a alguien / Que en su pueblo nadie enfermaba / Que el médico no lo sabía | “En un mapa figura lo que a alguien le interesa encontrar.”
? ¿Por qué elogia el plano del metro? | Porque es falso, pero útil / Porque es muy exacto / Porque no se rompe | “Precisamente por eso lo entiende cualquiera.”
? ¿Qué actitud defiende al final? | Preguntarse qué se ha dejado fuera / Desconfiar de toda tecnología / Volver a los mapas de papel | “Quien se acostumbra a preguntar qué falta en un mapa acaba preguntándolo también de un periódico.”
== speak
> Dio por sentado que todos pensábamos lo mismo.
> No conozco a nadie que haya leído el contrato entero.
@ ¿Qué se gana y qué se pierde cuando alguien se va a vivir a otro país? = What does someone gain, and what do they lose, when they go to live in another country? | 70 | se gana/ganar/gana/ganas/aprende/aprendes/descubre/descubres ; se pierde/perder/pierde/pierdes/deja/dejas/echa de menos/echas de menos ; no obstante/sin embargo/ahora bien/aunque/en cambio/por otro lado ; en definitiva/en conclusión/en última instancia/al final/en resumen
= Quien se va gana, para empezar, una segunda manera de mirar. Descubre que lo que llamaba «normal» era solo una costumbre de su calle. También gana paciencia, porque nadie es brillante en un idioma nuevo. Ahora bien, se pierde algo que no cabe en la maleta: ser entendido a la primera, sin explicar la broma. Aunque vuelva cada verano, siempre llega un poco tarde a las conversaciones. En definitiva, no creo que salga ganando ni perdiendo. Diría más bien que acaba viviendo con dos relojes, y que ninguno de los dos marca exactamente su hora.
== write | letter | 170-270 | isub cond | matiz ; conced* ; cuestion* ; trato ; en la medida de lo posible ; lament* ; queja ; agrade* ; plante* ; a mi juicio
The town council plans to close the small library near your home. Write a formal letter: say why it matters, show that you understand their reasons, and propose an alternative.
= Estimado señor alcalde:
= Me dirijo a usted como vecina del barrio de San Lázaro para plantear mi desacuerdo con el cierre de la biblioteca de la calle Olmo.
= Comprendo las razones que se han dado. El edificio es antiguo, los usuarios son pocos y el presupuesto no es infinito. No cuestiono esas cifras. Hay, sin embargo, un matiz que no aparece en ellas: quiénes son esos usuarios. Por la mañana van personas mayores que viven solas; por la tarde, niños que en su casa no tienen una mesa donde estudiar. A mi juicio, no se cierra una sala con libros, sino el único lugar del barrio en el que se puede estar sin pagar.
= Por ello, le agradecería que considerara una alternativa. Si la biblioteca abriera solo cuatro tardes por semana y los vecinos nos ocupáramos de una parte de las tareas, el gasto se reduciría a la mitad. Somos ya treinta y dos personas dispuestas a hacerlo.
= Lamentaría que una decisión tan importante se tomara sin habernos escuchado. Quedo a su disposición para hablarlo en persona.
= Atentamente,
= Pilar Otero

# t-c2-a | C2 test | Irony, precision and rhetoric
== listen | Discurso del inventor
Señoras y señores, gracias por este premio, que acepto con la modestia de quien lleva veinte años esperándolo.
Se me reconoce, dice el diploma, «por una vida dedicada al ahorro del tiempo». Inventé, como saben, la cena que se prepara en noventa segundos. Luego, la reunión que se celebra mientras se cena. Y, por fin, el aparato que escucha las notas de voz de mi madre y me las resume en una palabra. La palabra suele ser «llama».
He hecho cuentas. Entre unas cosas y otras, le he ahorrado a cada usuario tres horas al día. ¡Tres horas! Me preguntan a menudo qué hace la gente con ellas. Al principio no supe contestar, así que encargué un estudio, que es lo que hacemos los que no queremos mirar por la ventana. El estudio concluye que las dedican a probar aparatos nuevos para ahorrar tiempo.
No me malinterpreten. No reniego de nada. Ni que decir tiene que donaré este trofeo al museo, en cuanto encuentre un rato.
Pero la otra noche se fue la luz en mi casa, y mi hijo, que tiene seis años, me pidió que le pelara una naranja. Tardé una eternidad. Me salió la piel entera, en espiral, de una sola pieza. Él la levantó como si fuera una serpiente, y estuvimos un buen rato viendo cómo giraba a la luz de una vela.
No he conseguido fabricar nada mejor.
Muchas gracias. Perdonen que me haya alargado.
? ¿Qué tono domina en el discurso? | De ironía consigo mismo / De orgullo sincero / De enfado con el público | Acepta el premio “con la modestia de quien lleva veinte años esperándolo”.
? ¿Qué sugiere que la palabra suela ser «llama»? | Que un resumen no sustituye una conversación / Que el aparato está estropeado / Que la madre habla demasiado | La madre no quiere que la resuman, quiere que la llamen.
? ¿Qué absurdo revela el estudio? | Que el tiempo ahorrado se gasta en ahorrar más tiempo / Que nadie usa sus inventos / Que la gente duerme tres horas más | “Las dedican a probar aparatos nuevos para ahorrar tiempo.”
? ¿Qué función tiene la naranja? | Defender el valor de lo que se hace despacio / Presentar su próximo invento / Mostrar que es torpe con las manos | “Tardé una eternidad”, y “no he conseguido fabricar nada mejor”.
== read | Inventario
Cuando el notario preguntó si había algo más que declarar, los tres hermanos se miraron los zapatos.
Estaba la casa, estaba el coche, estaban las cuarenta y dos macetas. Estaba el reloj de pared, que según Amalia había pedido Andrés y que según Andrés nadie quería. Todo figuraba en la lista con su número y su valor aproximado. La vida entera de una mujer cabía en dos folios, a doble espacio.
—Queda lo del cajón —dijo por fin Luis.
El notario levantó la pluma.
—¿Dinero?
—No.
—¿Joyas?
—Tampoco.
Amalia abrió el bolso. Con el cuidado de quien transporta un huevo sacó un sobre, y del sobre, tres papelitos doblados. En cada uno, la letra picuda de la madre había escrito un nombre y una frase. Los habían encontrado debajo de los manteles. No llevaban fecha.
—«A Luis no lo llaméis los domingos, que duerme» —leyó Luis. Se aclaró la garganta y desdobló el segundo—. «A Andrés hay que preguntarle dos veces.»
Amalia no leyó el suyo. Lo volvió a doblar por el mismo pliegue, y los otros dos no insistieron, o insistieron como se insistía en aquella casa, que era callándose y acercándole el vaso de agua.
El notario, que llevaba treinta años repartiendo tazas y agravios, dejó la pluma en la mesa.
—Esto no puedo ponerlo —dijo.
—Ya.
—No tiene valor.
—No —dijo Amalia—. No tiene.
En la calle hacía un sol impropio de febrero. Al llegar al coche, Luis se volvió hacia su hermano.
—¿Quieres el reloj?
—No —dijo Andrés.
Luis esperó un segundo, con la llave en la mano.
—¿Quieres el reloj, Andrés?
? ¿Qué son los papelitos del sobre? | Notas de la madre sobre cómo cuidar a cada hijo / Instrucciones para repartir la herencia / Cartas de despedida | Cada una explica una manera de tratar a Luis o a Andrés.
? ¿Cómo se insiste «en aquella casa»? | Con gestos y en silencio / A gritos / Por escrito | “Callándose y acercándole el vaso de agua.”
? ¿Cómo hay que entender el «no tiene» de Amalia? | Que eso no se puede medir en dinero / Que le da la razón al notario / Que se avergüenza de su madre | Repite la frase del notario, pero acaba de guardar el papel sin poder leerlo.
? ¿Por qué repite Luis la pregunta? | Porque la madre dejó escrito que a Andrés hay que preguntarle dos veces / Porque Andrés no lo ha oído / Porque quiere quedarse el reloj | Es la nota la que habla: ahora la obedece.
== speak
> De haber sabido lo que costaba, me lo habría pensado dos veces.
> Lo que me preocupa no es que lo digan, sino que lo crean.
@ «Más vale tarde que nunca.» ¿Es siempre verdad? Improvisa una respuesta con un ejemplo. = “Better late than never.” Is it always true? Improvise an answer, with an example. | 80 | es decir/o sea/mejor dicho/en otras palabras/dicho de otro modo/más bien ; sin embargo/aunque/ahora bien/en cambio/no obstante/salvo ; recuerdo/por ejemplo/pongamos/imagina/imaginemos/una vez/cuando ; al final/en definitiva/quizá/tal vez/después de todo
= Depende de quién espere. Cuando el que llega tarde es un tren, el refrán funciona. Ahora bien, imaginemos una disculpa. Mi tío le pidió perdón a su hermano en el hospital, treinta años después de una pelea por una moto. Todos dijeron: más vale tarde que nunca. Yo miré la cara de mi padre y no vi alivio. Vi que hacía cuentas. Es decir, que la disculpa le devolvía al hermano y, a la vez, le enseñaba los treinta años que habían tirado. Aun así, le dio la mano. Quizá el refrán debería decir otra cosa: más vale tarde, pero no lo dejes para tarde.
== write | article | 190-290 | pres pret | matiz* ; acert*/aciert* ; escuet* ; rodeo* ; prescind* ; dichos* ; disimul* ; ni que decir tiene ; mal que ; a grandes rasgos
Write a newspaper column about an object that's useless and that you'd never throw away. Let it say something about you without your saying so.
= La llave de ninguna parte
= Tengo en el llavero una llave que no abre nada. Ni que decir tiene que lo he comprobado. Es pequeña, dorada en su día, con un número casi borrado que podría ser un 14 o un 11, según la luz y el ánimo.
= A grandes rasgos, sus defectos son los siguientes: pesa, hace ruido y se engancha en el forro de los abrigos. Cada cierto tiempo alguien me la señala. «¿Y esta?», preguntan. Yo respondo que es del trastero. No tenemos trastero.
= He vivido en nueve casas. De ocho devolví las llaves como es debido, en un sobre, con las lecturas del agua. De la novena, que fue la primera, salimos una noche con tres maletas y un canario, y mi madre cerró con dos vueltas. Me la dio en el autobús para que tuviera algo en la mano.
= El edificio ya no existe. Hay un gimnasio. Pasé por allí hace dos años y estuve un rato mirando a la gente correr sin moverse del sitio, a la altura, calculé, de mi cama.
= He pensado en prescindir de ella; el cerrajero del barrio, hombre escueto, me ofreció quitarla del aro. «Molesta», acertó a decir. Le contesté que sí, que muchísimo, y me la guardé antes de que buscara los alicates.
= Dichosa llave. Ayer, buscando la del portal, la probé sin darme cuenta. Por un segundo, lo juro, entró.

# t-c2-b | C2 test | Irony, precision and rhetoric
== listen | Oficio de árbitra
A: Se ha retirado usted después de veintidós temporadas. ¿La echará de menos alguien?
B: Espero que no. Un árbitro al que se recuerda es un árbitro que se equivocó.
A: Pues a usted se la recuerda.
B: Por un penalti, sí. He pitado más de seiscientos partidos y en las bodas me preguntan por uno.
A: ¿Fue penalti?
B: ¿Quiere la respuesta corta o la verdadera?
A: La verdadera.
B: Desde donde yo estaba, lo fue. Esa noche lo vi repetido cuarenta veces, y a la número cuarenta ya no lo era. Aquello me enseñó que hay dos partidos: el que se juega y el que se repite. Yo solo podía arbitrar el primero.
A: Ahora hay cámaras para eso.
B: Y me parece muy bien. Se discute lo mismo, pero con más detalle.
A: ¿Qué le gritaban?
B: De todo. Al principio, cosas de mujer; luego, cosas de árbitro. No sabe usted la alegría que me dio el cambio.
A: ¿Algún jugador le ha pedido perdón?
B: Uno. Me escribió veinte años después. Me decía que se había tirado. Precisamente en aquel penalti.
A: ¿Y usted qué le contestó?
B: Que ya lo había visto. Cuarenta veces.
? ¿Por qué espera que no la echen de menos? | Porque un buen árbitro pasa desapercibido / Porque odia el fútbol / Porque se retira enfadada | “Un árbitro al que se recuerda es un árbitro que se equivocó.”
? ¿Qué «dos partidos» distingue? | El que se vive y el que se ve repetido / El de ida y el de vuelta / El de los hombres y el de las mujeres | “El que se juega y el que se repite.”
? ¿Qué opina en realidad de las cámaras? | Que no han acabado con las discusiones / Que han resuelto el problema / Que deberían prohibirse | “Se discute lo mismo, pero con más detalle.”
? ¿Por qué le alegró que cambiaran los insultos? | Porque la trataban como a cualquier árbitro / Porque dejaron de insultarla / Porque eran más graciosos | Ya no la insultaban por ser mujer, sino por su trabajo.
== read | Elogio de lo provisional
Mi casa está sin terminar desde hace diecinueve años. No me refiero a nada grave: una bombilla que cuelga de su cable en el pasillo, una puerta apoyada en la pared, a la espera de bisagras, un trozo de zócalo del que hablamos con afecto, como de un pariente lejano. «Es provisional», decimos a las visitas. Las visitas, que también tienen casa, asienten.
Sospecho que lo provisional es lo único que dura. Lo definitivo se rompe, pasa de moda, se reforma. Nadie reforma una bombilla que cuelga. He visto caer edificios pensados para siglos y he visto, en una aldea, una cerca hecha con el somier de una cama que llevaba en pie desde la guerra.
No hago una apología de la chapuza, aunque alguien podría pensarlo al ver la puerta. Lo que defiendo es más bien una forma de estar en las cosas. Quien declara algo terminado deja de mirarlo. Lo inacabado, en cambio, obliga a cruzar el pasillo pensando «habría que», y en ese condicional modesto cabe el futuro entero de una familia.
Cuando murió mi padre, mi madre quiso, por fin, colgar la lámpara. Vino un electricista. Tardó doce minutos. La luz nueva, que era excelente, nos enseñó el pasillo tal como era: estrecho, corriente, con una mancha a la altura de la mano de un niño.
Estuvimos un rato mirando hacia arriba.
A la mañana siguiente la lámpara estaba en su caja y la bombilla, en su cable. Nadie confesó. Nadie, que yo sepa, ha preguntado.
La puerta, por cierto, la cuelgo el sábado.
? ¿Qué defiende, medio en broma? | Que lo provisional dura más que lo definitivo / Que hay que terminar lo que se empieza / Que los edificios antiguos son mejores | “Sospecho que lo provisional es lo único que dura.”
? ¿Qué valor da al «habría que»? | Mantiene abierto un futuro en común / Demuestra que son perezosos / Es un error de gramática | “En ese condicional modesto cabe el futuro entero de una familia.”
? ¿Por qué volvió la bombilla a su sitio? | Porque quitarla borraba algo del padre / Porque la lámpara no funcionaba / Porque el electricista se equivocó | La luz nueva era excelente. Lo que faltaba era otra cosa.
? ¿Cómo hay que leer la última frase? | Como una promesa que nadie se cree / Como un plan decidido / Como una queja de la madre | Después de diecinueve años y de todo lo dicho, es una broma cariñosa.
== speak
> Por poco que te guste, habrá que decírselo.
> No es que me sorprenda; es que me cuesta creerlo.
@ Convence a un público que no te cree de que algo muy pequeño puede mejorar el mundo. = Convince an audience that doesn't believe you that something very small can make the world better. | 80 | ustedes/vosotros/imaginen/imaginad/piensen/pensad/sé que/dirán/diréis ; no digo que/no es que/no solo/lo que ; sin embargo/aunque/ahora bien/en cambio/pero ; al final/en definitiva/quizá/tal vez/por eso
= Sé que han venido a oír hablar de grandes soluciones. Yo les traigo una silla. No digo que una silla vaya a salvar el planeta; digo que en mi calle alguien sacó una a la acera hace tres años y no la volvió a meter. Primero se sentó una señora con la compra. Después, el cartero. En cambio, a los bancos que puso el ayuntamiento, preciosos, no se sienta nadie, porque nadie los sacó para nadie. Ahora hay siete sillas y nos sabemos los nombres. Dirán que es poco. Quizá lo sea. Pero prueben esta noche a encontrar algo más barato que haga lo mismo.
== write | review | 190-290 | pres | matiz* ; acert*/aciert* ; escuet* ; ambigu* ; redundante* ; por no hablar de ; huelga decir ; mal que ; la talla ; conm* ; a grandes rasgos
Review something that can't really be reviewed: a silence, a queue, a Monday, the sea in winter. Keep the form of a review, right down to a recommendation.
= El domingo por la tarde
= Con más de dos mil funciones a sus espaldas, al menos en mi casa, el domingo por la tarde sigue dividiendo al público. Unos hablan de obra maestra del vacío. Otros se levantan en el entreacto a planchar.
= El argumento, a grandes rasgos, es escueto: no pasa nada. Huelga decir que esa nada está muy trabajada. La luz entra por la izquierda, tibia, y se retira con una lentitud que conmueve. Hay un televisor lejano que habla de ciclismo. Hay una nevera, espléndida en su papel, que arranca justo cuando creíamos estar solos.
= Donde la función acierta de lleno es en el tercer acto. Hacia las siete, sin que haya cambiado un solo mueble, aparece el lunes. No entra en escena, nadie lo nombra, y sin embargo ya no se mira otra cosa. Pocas veces he visto a un personaje ausente llenar tanto un salón.
= Se le puede reprochar cierta tendencia a repetirse, por no hablar del final, ambiguo hasta la crueldad: suena un despertador y no sabemos si es de verdad o de mañana.
= ¿Lo recomiendo? Sí, con un matiz. Vayan acompañados y no lleven el móvil, que la obra no está a la altura de los anuncios. Y si pueden, siéntense cerca de la ventana. Los niños pagan menos, aunque tardan años en entenderla.
`, (id) => id.split('-')[1]);
