// Spanish, levels A1 and A2. The format is explained in format.js.
import { parse } from './format.js';
export const A = parse(`
# a1-1 | Meeting people | Say who you are
can L | Catch names, ages and countries when people speak slowly.
can S | Say your name, your age, where you live and where you're from.
can R | Understand a short message from someone introducing themselves.
can W | Write a few lines about yourself.
== words
el nombre = name = Mi nombre es Ana.
el apellido = surname = Mi apellido es Ruiz.
el país = country = Perú es un país grande.
la ciudad = city = Vivo en una ciudad pequeña.
el amigo = friend = Leo es mi amigo.
el estudiante = student = Soy estudiante de español.
la clase = class = Somos diez en la clase.
tener = to have = Tengo catorce años.
vivir = to live = Vivo en Lima con mi familia.
hablar = to speak = Hablo español e inglés.
== grammar | Ser, tener and llamarse
Spanish verbs change with the person, so you can often leave out yo and tú.
* soy, eres, es, somos, sois, son = I am, you are, he or she is, we are, you all are, they are
Ser says who you are and where you're from.
* Soy de Perú. = I'm from Peru.
For age, Spanish uses tener. You have years.
* Tengo catorce años. = I'm fourteen.
Llamarse is for names. It needs a small extra word: me, te or se.
* Me llamo Ana. ¿Cómo te llamas? = My name is Ana. What's your name?
? Yo ___ de Colombia. | soy / eres / es | “Yo” goes with “soy”.
? ¿Cuántos años ___ tú? | tienes / tengo / tiene | Age uses “tener”, and “tú” goes with “tienes”.
? Mi amiga ___ llama Carla. | se / me / te | “Se llama” is for he or she.
? Nosotros ___ estudiantes. | somos / son / sois | “Nosotros” goes with “somos”.
? Mi madre ___ cuarenta años. | tiene / es / está | In Spanish you have years, so it's “tiene”.
? Ana y Leo ___ de Chile. | son / somos / es | Two people, so “son”.
== listen | Two new classmates
A: ¡Hola! Me llamo Leo. ¿Y tú?
B: Hola, Leo. Soy Carla. ¿De dónde eres?
A: Soy de Chile, pero vivo en Madrid. ¿Y tú?
B: Yo soy de aquí, de Madrid. ¿Cuántos años tienes?
A: Tengo trece años. ¿Y tú?
B: Catorce. ¿Hablas inglés?
A: Sí, un poco. En casa hablo español.
B: Muy bien. ¡Vamos a clase!
? Where is Leo from? | Chile / Madrid / Peru | He says “Soy de Chile”. Madrid is where he lives now.
? How old is Carla? | 14 / 13 / 12 | Leo is “trece”, 13. Carla says “Catorce”, 14.
? What does Leo speak at home? | Spanish / English / Both | “En casa hablo español.”
~ Soy de Chile, pero vivo en Madrid.
~ ¿Cuántos años tienes?
== speak
> Me llamo Carla y soy de Madrid.
> Tengo catorce años.
> Vivo en una ciudad grande.
@ ¿Quién eres? Di tu nombre, tu edad y dónde vives. = Who are you? Say your name, your age and where you live. | 8 | me llamo/soy/mi nombre ; años ; vivo
= Me llamo Marta. Tengo trece años y vivo en Valencia.
== read | Un mensaje de Lucía
¡Hola! Me llamo Lucía Gómez y soy de Argentina. Tengo quince años. Vivo en Mendoza, una ciudad muy bonita cerca de las montañas.
Soy estudiante. En mi clase somos veinte. Mi amigo Tomás es de Bolivia y habla español e inglés. Yo hablo español y un poco de francés.
¿Y tú? ¿Cómo te llamas? ¿En qué país vives?
? How old is Lucía? | 15 / 20 / 5 | “Tengo quince años.” Twenty is the size of her class.
? What is near her city? | Mountains / The sea / A lake | “Cerca de las montañas” means near the mountains.
? Who speaks English? | Tomás / Lucía / Nobody | Tomás “habla español e inglés”. Lucía speaks Spanish and some French.
== write | message | 25-60 | pres | nombre/llamo ; vivo ; años ; hablo ; ciudad ; país
Answer Lucía. Say your name, your age, where you live and what languages you speak. Ask her one question.
= Hola, Lucía. Me llamo Sam y tengo catorce años. Soy de Canadá y vivo en una ciudad grande. Soy estudiante. Hablo inglés y un poco de español. ¿Te gusta tu clase? ¡Hasta luego!

# a1-2 | Family and home | Describe people and places
can L | Understand who's who when someone describes their family.
can S | Describe a person in your family in a few short sentences.
can R | Find facts in a short description of a home.
can W | Write a short description of your family and your home.
== words
la madre = mother = Mi madre es alta.
el padre = father = Mi padre cocina muy bien.
el hermano = brother = Tengo un hermano.
la abuela = grandmother = Mi abuela vive con nosotros.
la casa = house = La casa es blanca.
la habitación = bedroom = Mi habitación es pequeña.
la cocina = kitchen = Comemos en la cocina.
alto = tall = Mi hermano es alto.
simpático = friendly = Tu amigo es muy simpático.
pequeño = small = El jardín es pequeño.
== grammar | Words that match
Nouns are masculine or feminine. The words that describe them match, and they match for more than one too.
* un chico alto, una chica alta = a tall boy, a tall girl
* dos casas blancas = two white houses
My, your and his or her match the thing you have, not the owner.
* mi hermano, mis hermanos = my brother, my brothers
* su casa = his, her or their house
? Mi hermana es muy ___. | alta / alto / altas | “Hermana” is feminine, and there's one of her.
? Vivo con ___ abuelos. | mis / mi / me | “Abuelos” is more than one, so “mis”.
? La casa tiene tres habitaciones ___. | pequeñas / pequeña / pequeños | “Habitaciones” is feminine, and there are three.
? Mi madre ___ el pelo negro. | tiene / es / está | Hair and eyes use “tener”.
? Pablo vive con ___ padre. | su / sus / se | One father, so “su”.
? En ___ cocina hay una mesa. | la / el / los | “Cocina” is feminine.
== listen | La familia de Pablo
A: ¿Quién es, Pablo?
B: Es mi hermana Elena. Tiene dieciocho años.
A: Es muy alta. ¿Y esta señora?
B: Es mi abuela. Se llama Rosa y vive con nosotros.
A: ¿Tienes más hermanos?
B: Sí, un hermano pequeño. Se llama Dani y tiene seis años.
A: ¿Y tus padres?
B: Mi padre es cocinero y mi madre es profesora. Son muy simpáticos.
? Who lives with the family? | The grandmother / An aunt / A friend | “Es mi abuela” and “vive con nosotros”.
? How old is Dani? | 6 / 16 / 18 | “Tiene seis años.” Elena is the one who's eighteen.
? What does Pablo's father do? | He's a cook / He's a teacher / He's a doctor | “Mi padre es cocinero.” His mother is the teacher.
~ Mi abuela vive con nosotros.
~ Tengo un hermano pequeño.
== speak
> Mi hermana es alta y simpática.
> En mi casa hay tres habitaciones.
> Mi abuela tiene el pelo blanco.
@ ¿Cómo es tu familia? = What is your family like? | 10 | mi/mis ; se llama/se llaman/tiene/tengo ; es/son
= Mi familia es pequeña. Mi madre se llama Ana y es muy simpática. Tengo un hermano alto.
== read | Una casa en el campo
Mi casa está en el campo, cerca de un río. No es muy grande, pero es bonita. Tiene dos pisos.
Abajo están la cocina y el salón. En la cocina hay una mesa grande y seis sillas. Mi familia come allí todos los días.
Arriba hay tres habitaciones. La habitación de mis padres es grande. Mi hermano y yo tenemos una habitación pequeña con dos camas. Mi abuela duerme en la otra habitación.
También tenemos un jardín con árboles y un perro viejo que se llama Tango.
? Where does the family eat? | In the kitchen / In the living room / In the garden | The big table is in “la cocina”, and “mi familia come allí”.
? Who shares a bedroom? | The writer and a brother / The parents and a baby / The grandmother and the dog | “Mi hermano y yo tenemos una habitación pequeña con dos camas.”
? What is Tango? | A dog / A tree / A river | “Un perro viejo que se llama Tango.”
== write | email | 30-75 | pres | madre/padre ; hermano/hermana ; casa ; habitación/habitaciones ; simpático/simpática ; alto/alta ; pequeño/pequeña
Write an email to a new friend. Describe two people in your family and your home.
= Hola, Carla:
= Esta es mi familia. Vivo con mi padre y mi hermana. Mi padre es alto y muy simpático. Mi hermana se llama Nora y tiene diez años. Nuestra casa es pequeña. Tiene dos habitaciones y una cocina grande.
= ¡Un abrazo!
= Sam

# a1-3 | A normal day | Talk about routines and times
can L | Understand times and simple routines.
can S | Say what you do on a normal day.
can R | Follow a text about someone's week.
can W | Write about your day, with times.
== words
levantarse = to get up = Me levanto a las siete.
desayunar = to have breakfast = Desayuno pan con tomate.
el colegio = school = Voy al colegio en autobús.
comer = to eat = Comemos a las dos.
estudiar = to study = Estudio por la tarde.
el trabajo = work = Mi padre va al trabajo en tren.
temprano = early = Los lunes me levanto temprano.
tarde = late = Los sábados cenamos tarde.
la semana = week = Esta semana no hay clase.
siempre = always = Siempre leo por la noche.
== grammar | The present
Take off -ar, -er or -ir and add the ending for the person.
* trabajo, trabajas, trabaja, trabajamos, trabajáis, trabajan = trabajar, to work
* como, comes, come, comemos, coméis, comen = comer, to eat
* vivo, vives, vive, vivimos, vivís, viven = vivir, to live
Some verbs are about yourself. They take a small extra word: me, te, se, nos, os, se.
* Me levanto a las siete. = I get up at seven.
? Mi hermano ___ en un hospital. | trabaja / trabajo / trabajas | “Mi hermano” is he, so the ending is -a.
? Nosotros ___ a las dos. | comemos / comen / comes | “Nosotros” with an -er verb ends in -emos.
? ¿A qué hora ___ levantas? | te / me / se | “Tú” goes with “te”.
? Yo siempre ___ por la noche. | leo / lee / leen | “Yo” ends in -o.
? La clase empieza ___ las ocho. | a / en / de | Clock times use “a”.
? Ellos ___ en un piso. | viven / vivimos / vivís | “Ellos” with an -ir verb ends in -en.
== listen | El día de Inés
Hola, soy Inés. Soy médica y trabajo en un hospital. Me levanto muy temprano, a las seis. Desayuno café y pan.
Voy al trabajo en bicicleta y empiezo a las siete y media. A las dos como con mis compañeros. Por la tarde estudio inglés una hora.
Siempre ceno tarde, a las diez. Los domingos no trabajo. Me levanto a las once y paseo con mi perro.
? What time does Inés start work? | 7:30 / 7:00 / 6:00 | “Empiezo a las siete y media.” Six is when she gets up.
? How does she go to work? | By bike / By bus / On foot | “En bicicleta.”
? What does she do on Sundays? | She gets up late / She studies English / She works until two | “Los domingos no trabajo. Me levanto a las once.”
~ Me levanto muy temprano, a las seis.
~ A las dos como con mis compañeros.
== speak
> Me levanto a las siete y media.
> Voy al colegio en autobús.
> Por la noche ceno con mi familia.
@ ¿Cómo es un día normal para ti? = What is a normal day like for you? | 12 | me levanto/me despierto/desayuno ; a las/a la ; por la/después/luego
= Me levanto a las siete y desayuno pan. Voy al colegio a las ocho. Por la tarde estudio y después leo.
== read | La semana de Hugo
Me llamo Hugo y tengo doce años. De lunes a viernes me levanto a las siete y cuarto. Mi colegio está cerca de casa y voy a pie con mi hermana.
Las clases empiezan a las ocho y media y terminan a las dos. Como en casa con mi abuelo, que cocina muy bien.
Los lunes y los miércoles tengo clase de guitarra a las cinco. Los martes y los jueves juego al fútbol. Los viernes por la tarde no hago nada: leo, escucho música o hablo con mis amigos.
Los sábados me levanto tarde. Por la noche vemos una película en familia.
? When does Hugo play football? | Tuesdays and Thursdays / Mondays and Wednesdays / Fridays | “Los martes y los jueves juego al fútbol.”
? Who does he have lunch with? | His grandfather / His sister / His friends | “Como en casa con mi abuelo.”
? What are his Friday afternoons like? | Relaxed / Busy with sport / Full of lessons | “No hago nada”, and then he reads, listens to music or chats.
== write | message | 35-80 | pres | levanto ; temprano ; tarde ; siempre ; colegio/trabajo ; desayuno ; semana
Write about a normal day. Say when you get up, what you do in the morning and the afternoon, and when you have dinner.
= Siempre me levanto temprano, a las seis y media. Desayuno leche con cereales y voy al colegio en metro. Tengo clase de nueve a tres. Por la tarde estudio en casa y juego con mi hermano. Ceno a las nueve con mis padres. Los sábados me levanto tarde.

# a1-4 | Food you like | Order, and say what you like
can L | Understand an order in a café.
can S | Say what you like and don't like, and order something.
can R | Read a short menu and pick what suits you.
can W | Write a note about the food you like.
== words
el agua = water = Un agua, por favor.
el pan = bread = El pan está en la mesa.
la leche = milk = Tomo café con leche.
la manzana = apple = Quiero dos manzanas.
el pollo = chicken = Hoy comemos pollo.
el pescado = fish = El pescado está muy rico.
la verdura = vegetables = Como verdura todos los días.
el postre = dessert = De postre hay fruta.
rico = tasty = ¡Qué rico está el pan!
caro = expensive = Es un restaurante caro.
== grammar | Gustar and hay
To say you like something, Spanish says that it pleases you. The verb matches the thing, not you.
* Me gusta el pan. = I like bread.
* Me gustan las manzanas. = I like apples.
* No me gusta cocinar. = I don't like cooking.
Change the first word for other people: me, te, le, nos, os, les.
* A Leo le gusta el pescado. = Leo likes fish.
Hay means there is or there are. It never changes.
* Hay dos manzanas en la mesa. = There are two apples on the table.
? Me ___ las verduras. | gustan / gusta / gusto | “Las verduras” is more than one, so “gustan”.
? ¿Te ___ cocinar? | gusta / gustan / gustas | An activity counts as one thing, so “gusta”.
? A mi madre ___ gusta el café. | le / me / se | “A mi madre” goes with “le”.
? En la mesa ___ tres platos. | hay / está / es | For “there are”, use “hay”.
? A nosotros ___ gustan los postres. | nos / les / os | “A nosotros” goes with “nos”.
? No ___ gusta la leche. | me / yo / mi | It's “me”, never “yo”: the milk doesn't please me.
== listen | En el café
A: Buenas tardes. ¿Qué desea?
B: Quiero un bocadillo de pollo y un agua, por favor.
A: ¿Con gas o sin gas?
B: Sin gas.
A: Muy bien. ¿Y de postre?
B: ¿Qué hay?
A: Hay fruta, helado y tarta de manzana.
B: No me gusta mucho la fruta. Un helado, por favor.
A: ¿De chocolate o de limón?
B: De limón. ¿Cuánto es todo?
A: Son doce euros.
B: Aquí tiene. Gracias.
? What does the customer drink? | Still water / Sparkling water / Coffee with milk | “Sin gas” means still.
? Which dessert do they choose? | Lemon ice cream / Chocolate ice cream / Apple tart | “Un helado”, and then “de limón”.
? How much is it? | 12 euros / 2 euros / 20 euros | “Son doce euros.”
~ Hay fruta, helado y tarta de manzana.
~ Un agua sin gas, por favor.
== speak
> Quiero un bocadillo de pollo, por favor.
> Me gustan mucho las manzanas.
> No me gusta el pescado.
@ ¿Qué comidas te gustan y qué no te gusta? = What food do you like, and what don't you like? | 10 | me gusta/me gustan/me encanta/me encantan ; no me gusta/no me gustan
= Me gusta mucho el pan con tomate y me encantan las manzanas. No me gusta la leche.
== read | El menú del día
Restaurante La Parra. Menú del día, 14 euros.
De primero: sopa de verdura, ensalada o pasta con queso.
De segundo: pollo con patatas, pescado con arroz o tortilla.
De postre: fruta, helado o flan.
Pan y agua incluidos. El café cuesta un euro y medio más.
Abierto de martes a domingo, de una a cuatro. Los lunes está cerrado.
? You don't eat meat or fish. Which main course can you have? | The omelette / The chicken / The rice dish | “Tortilla” is made with eggs. The rice comes with fish.
? What costs extra? | Coffee / Bread / Water | “El café cuesta un euro y medio más.”
? When can you have lunch there? | Sunday at 2 pm / Monday at 2 pm / Friday at 12 | It opens at one, and it's closed on Mondays.
== write | message | 30-75 | pres | pan ; pescado ; pollo ; verdura/verduras ; manzana/manzanas ; postre ; rico/rica ; agua ; leche
A friend is cooking for you and asks what you like. Say what you like, what you don't like and what you want for dessert.
= Me gusta mucho el pollo con verduras. A mi hermana le gustan las ensaladas. No me gusta el pescado, pero me encanta el pan con aceite. De postre quiero manzanas o helado. ¡Tu helado de limón está muy rico! ¿Qué te gusta a ti?

# a2-1 | Making plans | Invite, accept and say no
can L | Understand when and where people agree to meet.
can S | Invite someone, and accept or turn down an invitation.
can R | Understand messages about plans and changes.
can W | Write a short message to make a plan.
== words
quedar = to meet up = ¿Quedamos a las seis?
la entrada = ticket = Tengo dos entradas para el cine.
el partido = match = El partido empieza a las ocho.
la fiesta = party = La fiesta es el sábado.
el cumpleaños = birthday = Mañana es mi cumpleaños.
el fin de semana = weekend = ¿Qué haces el fin de semana?
invitar = to invite = Voy a invitar a toda la clase.
poder = to be able to = Hoy no puedo salir.
ocupado = busy = Mi padre está muy ocupado.
juntos = together = Vamos juntos al cine.
== grammar | Going to: ir a and a verb
For plans, use a form of ir, then a, then a verb that doesn't change.
* Voy a ver una película. = I'm going to see a film.
* ¿Vais a venir? = Are you all going to come?
Querer and poder also take a verb that doesn't change. Their own middle does, except with nosotros and vosotros.
* Quiero ir, pero no puedo salir. = I want to go, but I can't go out.
* No podemos ir. = We can't go.
? Mañana ___ a visitar a mi tía. | voy / ir / fui | “Mañana” is still to come: “voy a” and the verb.
? ¿Vas a ___ con nosotros? | venir / vienes / vienen | After “ir a” the verb doesn't change.
? Nosotros no ___ ir hoy. | podemos / puedemos / pueden | With “nosotros” the o stays: “podemos”.
? Mi primo ___ comprar las entradas. | quiere / quere / quieren | The e becomes ie, and “mi primo” is he.
? ¿A qué hora ___ la película? | empieza / empeza / empiezo | The e becomes ie, and the film is an it.
? El sábado mis amigos y yo ___ a jugar al tenis. | vamos / van / voy | My friends and I are “nosotros”.
== listen | La fiesta de Iván
A: Oye, Marina, ¿qué vas a hacer el sábado?
B: Por la mañana tengo partido de baloncesto. ¿Por qué?
A: Es el cumpleaños de Iván y vamos a hacer una fiesta en su casa.
B: ¡Qué bien! ¿A qué hora?
A: A las siete. ¿Puedes venir?
B: Sí, pero voy a llegar un poco tarde, sobre las ocho. Primero tengo que cenar con mis abuelos.
A: No pasa nada. ¿Compramos el regalo juntas?
B: Vale. ¿Quedamos el viernes después de clase?
A: Perfecto. A las cinco, delante de la librería.
? Why is Marina going to be late? | She's having dinner with her grandparents / She has a match / She has to buy a present | “Primero tengo que cenar con mis abuelos.” The match is in the morning.
? What time does the party start? | 7 / 8 / 5 | It starts at “las siete”. Eight is when Marina will get there.
? Where are they meeting on Friday? | Outside the bookshop / At Iván's house / At the basketball court | “Delante de la librería” means outside the bookshop.
~ Vamos a hacer una fiesta en su casa.
~ ¿Quedamos el viernes después de clase?
== speak
> ¿Quieres venir al cine con nosotros?
> Lo siento, hoy no puedo salir.
> Vamos a quedar a las seis en la plaza.
@ Invita a un amigo a hacer algo el fin de semana. Di qué, cuándo y dónde. = Invite a friend to do something at the weekend. Say what, when and where. | 12 | quieres/puedes/vamos/te gustaría ; sábado/domingo/viernes/fin de semana ; en/a las/al
= ¿Quieres venir a la playa el sábado? Vamos a salir a las diez. Quedamos en la estación y vamos juntos en tren.
== read | Cambio de planes
Bruno: Hola a todos. El concierto del viernes no va a ser en el parque, porque va a llover. Va a ser en el teatro, a las nueve.
Alba: Gracias, Bruno. ¿Las entradas son las mismas?
Bruno: Sí, son las mismas. Pero el teatro es pequeño y no van a dejar entrar a nadie después de las nueve.
Alba: Entonces quedamos a las ocho y media en la puerta. Yo voy a llevar bocadillos.
Nico: Yo no puedo ir. Estoy enfermo. Mi hermana quiere ir con mi entrada. ¿Os parece bien?
Alba: ¡Claro! Espero verte pronto.
? Why has the place changed? | Because of rain / The park is closed / There are too many people | “Porque va a llover.”
? What happens if you arrive at quarter past nine? | You can't go in / You pay more / You sit at the back | “No van a dejar entrar a nadie después de las nueve.”
? Who is going to use Nico's ticket? | His sister / Alba / Nobody | “Mi hermana quiere ir con mi entrada.”
== write | message | 40-85 | near | quedar/quedamos ; entrada/entradas ; fiesta ; cumpleaños ; fin de semana ; puedes/puedo/podemos ; juntos/juntas ; invitar/invito
Invite a friend to something this weekend. Say what you're going to do, where and when you'll meet, and ask them to answer.
= Hola, Nico. El sábado es mi cumpleaños y voy a hacer una fiesta en casa. Vamos a comer pizza y a ver una película. ¿Puedes venir? Si quieres, quedamos a las seis en la plaza y vamos juntos. También voy a invitar a tu hermana. Escríbeme pronto.

# a2-2 | Around town | Ask the way and give directions
can L | Follow simple directions.
can S | Ask the way, and tell someone how to get somewhere.
can R | Understand a short leaflet for visitors.
can W | Write directions to your home.
== words
la calle = street = Vivo en una calle tranquila.
la esquina = corner = La farmacia está en la esquina.
el semáforo = traffic light = Gira en el semáforo.
la derecha = right = El banco está a la derecha.
la izquierda = left = Gira a la izquierda.
cruzar = to cross = Cruza la calle con cuidado.
seguir = to carry on = Sigue todo recto.
el puente = bridge = El museo está después del puente.
cerca = near = El mercado está cerca.
lejos = far = ¿Está lejos la playa?
== grammar | Telling a friend what to do
To tell a friend to do something, use the he or she form of the present.
* Cruza la calle y gira a la derecha. = Cross the street and turn right.
Eight common verbs have a short form of their own.
* ven, ten, pon, sal, haz, di, ve, sé = come, have, put, leave, do, say, go, be
It, him and her go on the end of a command, and before other verbs.
* ¿El mapa? Llévalo tú. = The map? You take it.
* Lo veo todos los días. = I see it every day.
? ___ todo recto hasta el puente, por favor. | Sigue / Sigues / Seguir | A command to a friend uses the he or she form: “sigue”.
? Por favor, ___ aquí. | ven / vienes / venir | “Venir” has its own short command: “ven”.
? ¿El mapa? ___ tengo yo. | Lo / La / Le | “El mapa” is masculine, even though it ends in -a.
? ¿Las entradas? Cómpra___ en la puerta. | las / los / la | “Las entradas” is feminine and more than one.
? ___ cuidado con las bicicletas. | Ten / Tienes / Tener | “Tener” has its own short command: “ten”.
? ___ del metro y espérame en la puerta. | Sal / Sale / Salir | “Salir” has its own short command: “sal”.
== listen | ¿Dónde está el museo?
A: Perdona, ¿el Museo del Mar está cerca?
B: Sí, a unos diez minutos a pie. Sigue esta calle todo recto hasta el semáforo.
A: Hasta el semáforo, vale.
B: Allí gira a la izquierda y cruza el puente.
A: ¿Y después?
B: Después del puente, toma la segunda calle a la derecha. El museo está en la esquina, al lado de una panadería.
A: ¿Está abierto hoy?
B: Sí, pero cierra a las dos. ¡Date prisa!
? What do you do at the traffic light? | Turn left / Turn right / Go straight on | “Allí gira a la izquierda.”
? What is next to the museum? | A bakery / A bridge / A school | “Al lado de una panadería.”
? Why does the visitor need to hurry? | It closes at two / It opens at ten / It's far away | “Cierra a las dos.”
~ Gira a la izquierda y cruza el puente.
~ El museo está en la esquina.
== speak
> Perdona, ¿dónde está la estación?
> Sigue recto y gira a la derecha.
> Está al lado del puente, no muy lejos.
@ Un turista quiere ir de tu casa a una tienda. ¿Cómo va? = A visitor wants to go from your home to a shop. How do they get there? | 12 | sigue/gira/cruza/toma/ve/sal ; derecha/izquierda/recto ; calle/plaza/esquina/semáforo/lado
= Sal de casa y sigue recto hasta la plaza. Gira a la izquierda en el semáforo y cruza la calle. La tienda está en la esquina.
== read | Una mañana en Valdemar
Valdemar es una ciudad pequeña junto al mar. En una mañana puedes verla a pie.
Empieza en la plaza Mayor. Sube a la torre: desde arriba se ve todo el puerto. La entrada cuesta tres euros, pero es gratis para menores de doce años.
Después baja por la calle del Pez, donde hay tiendas de artesanía. Las del final de la calle son más baratas.
Cruza el puente viejo y llegas al mercado. Abre todos los días menos el lunes. Prueba las empanadas de atún y pide un zumo de naranja.
Termina en la playa. No está lejos: son cinco minutos. ¡Lleva agua y una gorra!
? Who goes up the tower for free? | A ten-year-old / A student of sixteen / Everybody on Mondays | “Gratis para menores de doce años.”
? Where are the craft shops cheapest? | At the end of calle del Pez / In the main square / By the beach | “Las del final de la calle son más baratas.”
? Which day shouldn't you go to the market? | Monday / Sunday / Saturday | “Todos los días menos el lunes.”
== write | message | 40-90 | cmd*3 | calle ; esquina ; semáforo ; derecha ; izquierda ; puente ; cerca ; lejos ; sigue ; cruza
A friend is coming to your home from the station. Write directions, with at least three different commands.
= Sal de la estación y cruza la calle. Sigue recto hasta el semáforo y gira a la derecha. Después toma la primera calle a la izquierda. Mi casa está en la esquina, al lado de una farmacia. No está lejos: son diez minutos a pie. ¡Llámame si tienes problemas!

# a2-3 | What happened yesterday | Say what you did
can L | Follow a simple account of what somebody did.
can S | Say what you did last weekend.
can R | Understand a short text about a trip.
can W | Write about a day out, in order.
== words
ayer = yesterday = Ayer fui al cine.
anoche = last night = Anoche cenamos fuera.
el viaje = trip = El viaje fue muy largo.
perder = to lose = Perdí las llaves en el autobús.
encontrar = to find = Encontré un libro muy bueno.
la maleta = suitcase = Mi maleta es negra.
el mar = sea = Fuimos al mar en tren.
primero = first = Primero comimos en el hotel.
luego = then = Luego vimos el castillo.
de repente = suddenly = De repente empezó a llover.
== grammar | The preterite: it happened, and it's over
Use it for things that happened once, or at a set time.
* hablé, hablaste, habló, hablamos, hablasteis, hablaron = hablar, and other -ar verbs
* comí, comiste, comió, comimos, comisteis, comieron = comer, and other -er and -ir verbs
Ser and ir share the same forms.
* fui, fuiste, fue, fuimos, fuisteis, fueron = I was or I went, and so on
Some everyday verbs have their own.
* hice, tuve, estuve, dije, vi = I did, I had, I was, I said, I saw
? Ayer yo ___ a la playa con mi prima. | fui / voy / fue | “Ayer” is over, and “yo” goes with “fui”.
? ¿Qué ___ tú anoche? | hiciste / hice / haces | “Anoche” is over, and “tú” goes with “hiciste”.
? Anoche el tren ___ a las once. | llegó / llegué / llega | The train is an it: “llegó”, with the accent at the end.
? Nosotros ___ en un restaurante el sábado pasado. | comimos / comemos / comieron | “El sábado pasado” is over. “Comemos” is the present.
? Mis padres ___ el museo en 2019. | vieron / vio / ven | Two people and a closed date: “vieron”.
? La semana pasada yo ___ un examen. | tuve / tení / tengo | “Tener” is irregular here: “tuve”.
== listen | Un viaje con sorpresas
El mes pasado fui a Cádiz con mi hermano. Salimos de Madrid a las ocho, pero perdimos el primer tren porque mi hermano olvidó las entradas en casa.
Tomamos el siguiente y llegamos a las tres de la tarde. Dejamos las maletas en el hotel y fuimos directos al mar. De repente empezó a llover muchísimo.
Entramos en un bar pequeño y comimos el mejor pescado de mi vida. El dueño nos contó historias del puerto y al final no pagamos el postre. Fue un día perfecto.
? Why did they miss the first train? | The brother left the tickets at home / They woke up late / It was raining | “Mi hermano olvidó las entradas en casa.”
? What did they do first in Cádiz? | Left their bags at the hotel / Went to the sea / Had lunch | “Dejamos las maletas en el hotel”, and then they went to the sea.
? What was free? | The dessert / The fish / The hotel | “Al final no pagamos el postre.”
~ Perdimos el primer tren.
~ De repente empezó a llover.
== speak
> El sábado fui al mar con mis amigos.
> Primero comimos y luego vimos una película.
> Anoche no dormí bien.
@ ¿Qué hiciste el fin de semana pasado? = What did you do last weekend? | 14 | fui/fuimos/hice/salí/vi/comí/jugué/estuve ; primero/luego/después/el sábado/el domingo ; con/en/a/al
= El sábado fui al centro con mi hermana. Primero compramos un libro y luego comimos pizza. El domingo estudié y vi una película en casa.
== read | La maleta equivocada
La semana pasada volé a Bogotá por trabajo. En el aeropuerto recogí una maleta negra y tomé un taxi. En el hotel abrí la maleta y encontré unos zapatos rojos, una falda y un libro de poesía. ¡No era mi maleta!
Llamé al aeropuerto y me dieron un número de teléfono. La dueña de la maleta se llama Irene. Hablamos y quedamos en una cafetería cerca de su casa.
Irene llegó con mi maleta y con dos cafés. Me contó que es profesora y que ella escribió el libro de poesía. Hablamos dos horas.
Al final me regaló el libro. Ayer lo terminé. Me gustó mucho.
? How did the writer know it was the wrong suitcase? | Someone else's things were inside / It was a different colour / It had another name on it | Inside were red shoes, a skirt and a book of poems.
? Who wrote the poetry book? | Irene / The narrator / A friend of Irene's | “Ella escribió el libro de poesía.”
? What did the writer do yesterday? | Finished the book / Flew home / Met Irene again | “Ayer lo terminé.”
== write | diary | 50-105 | pret | ayer ; viaje ; primero ; luego ; mar ; maleta ; perd* ; encontr* ; de repente ; anoche
Write a diary entry about a day out. Say where you went, what you did first and then, and one thing that surprised you.
= Querido diario:
= Ayer fui a la montaña con mi clase. Salimos a las ocho y llegamos a las diez. Primero caminamos tres horas y luego comimos junto a un río. De repente vi un ciervo entre los árboles. Nadie habló. Fue increíble. Por la noche encontré una hoja en mi bolsillo y la guardé en este cuaderno.

# a2-4 | When I was little | Describe how things used to be
can L | Understand someone describing how life used to be.
can S | Describe what you were like as a child.
can R | Compare then and now in a short text.
can W | Write about a place you knew as a child.
== words
la infancia = childhood = Tuve una infancia feliz.
el pueblo = village = Mi pueblo tiene cien casas.
el juguete = toy = Este juguete es de madera.
antes = before = Antes no había móviles.
ahora = now = Ahora vivo en la ciudad.
el vecino = neighbour = Mi vecino toca el piano.
el bosque = forest = Paseamos por el bosque.
jugar = to play = Jugaba en la calle con mis primos.
tranquilo = quiet = Era un lugar tranquilo.
a menudo = often = A menudo comíamos en el jardín.
== grammar | The imperfect: how things used to be
Use it for habits and descriptions in the past.
* jugaba, jugabas, jugaba, jugábamos, jugabais, jugaban = jugar, and other -ar verbs
* vivía, vivías, vivía, vivíamos, vivíais, vivían = vivir, and other -er and -ir verbs
Only three verbs are irregular.
* era, iba, veía = I was, I used to go, I used to see
To compare, use más or menos and que, or tan and como.
* El pueblo era más tranquilo que la ciudad. = The village was quieter than the city.
? De pequeña, Rosa ___ en un pueblo. | vivía / vive / vivían | “De pequeña” is how things were for a while: imperfect.
? Cuando éramos niños, nosotros ___ al río. | íbamos / vamos / iban | A habit in the past, and “nosotros”: “íbamos”.
? Antes no ___ ordenadores en el colegio. | había / habían / eran | “Había” never changes: there was, there were.
? Mi casa era ___ pequeña que esta. | más / tan / muy | “Que” at the end needs “más” or “menos” before it.
? Mi abuelo ___ alto y muy tranquilo. | era / fui / eran | Describing a person in the past: “era”.
? El bosque no era tan grande ___ ahora. | como / que / más | “Tan” goes with “como”.
== listen | La abuela recuerda
A: Abuela, ¿cómo era tu infancia?
B: Muy diferente de la tuya. Vivíamos en un pueblo de cien personas.
A: ¿Y qué hacías después de clase?
B: Ayudaba en casa y luego jugaba en el bosque con los hijos de los vecinos. No comprábamos juguetes. Los hacíamos nosotros, con madera.
A: ¿Había televisión?
B: Solo había una, en el bar. Los domingos íbamos todos a verla.
A: ¿Eras feliz?
B: Sí. Teníamos menos dinero que ahora, pero siempre estábamos juntos.
? Where did the toys come from? | The children made them / A shop in the village / The neighbours gave them | “Los hacíamos nosotros, con madera.”
? When did they watch television? | On Sundays / Every evening / Never | “Los domingos íbamos todos a verla.”
? How does she compare then and now? | They had less money, but they were together / They had more money and more time / She was unhappy then | “Teníamos menos dinero que ahora, pero siempre estábamos juntos.”
~ Vivíamos en un pueblo de cien personas.
~ Los domingos íbamos todos a verla.
== speak
> De pequeño vivía cerca del bosque.
> Antes jugábamos en la calle todos los días.
> Mi pueblo era más tranquilo que la ciudad.
@ ¿Cómo eras de pequeño? ¿Qué hacías? = What were you like as a child? What did you use to do? | 14 | era ; jugaba/iba/tenía/vivía/leía/hacía/me gustaba ; siempre/a menudo/todos los/todas las/con
= De pequeño era muy tranquilo. Vivía en un pueblo y jugaba con mis vecinos todos los días. Siempre tenía un libro en la mochila.
== read | La calle donde crecí
Crecí en una calle estrecha del centro. Antes había una panadería, una zapatería y un cine muy pequeño con sillas de madera. Por las tardes los niños jugábamos al fútbol y los vecinos sacaban las sillas a la puerta para hablar.
No teníamos móviles. Si querías ver a un amigo, ibas a su casa y gritabas su nombre desde la calle.
Ahora la panadería es una tienda de móviles y el cine es un hotel. Hay más turistas que vecinos. La calle está más limpia y las casas son más bonitas, pero es menos divertida.
El domingo pasado vi a dos niñas con una pelota. Me invitaron a jugar, y jugué.
? What is the cinema now? | A hotel / A phone shop / A bakery | “El cine es un hotel.” The bakery is the phone shop.
? How did children call for a friend? | They shouted from the street / They phoned / They left a note | “Gritabas su nombre desde la calle.”
? What does the writer miss? | People out in the street / Cleaner houses / More tourists | It's cleaner now, “pero es menos divertida”. Before, neighbours and children were outside.
== write | blog | 60-125 | imp | infancia ; pueblo ; juguete* ; antes ; ahora ; vecin* ; bosque ; a menudo ; tranquil*
Write a blog post about a place you used to go to as a child. Describe it, say what you used to do there, and compare it with now.
= El jardín de mi abuela
= Cuando era pequeño, pasaba los veranos en casa de mi abuela. La casa estaba en un pueblo tranquilo y tenía un jardín enorme. A menudo jugaba allí con los hijos de los vecinos. Subíamos a los árboles, hacíamos barcos de papel y comíamos higos.
= Ahora la casa es de otra familia y el jardín es más pequeño que antes. ¿Y vosotros? ¿Adónde ibais de pequeños?
`);
