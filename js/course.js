// The course. Every unit has the same ten phrases in each language, plus a conversation built from them.
// Columns: English | Spanish | French | German | Italian
export const LANGS = {
  es: { name: 'Spanish', own: 'Español', tag: 'es-ES', hi: '¡Hola!', accents: 'áéíóúñü¿¡' },
  fr: { name: 'French', own: 'Français', tag: 'fr-FR', hi: 'Bonjour !', accents: 'àâçéèêëîïôùû' },
  de: { name: 'German', own: 'Deutsch', tag: 'de-DE', hi: 'Hallo!', accents: 'äöüß' },
  it: { name: 'Italian', own: 'Italiano', tag: 'it-IT', hi: 'Ciao!', accents: 'àèéìòù' },
};
const COLS = ['en', 'es', 'fr', 'de', 'it'];

const UNITS = [
  { title: 'Saying hello', about: 'Names, places and small talk', text: `
Good morning. | Buenos días. | Bonjour. | Guten Morgen. | Buongiorno.
What's your name? | ¿Cómo te llamas? | Comment tu t'appelles ? | Wie heißt du? | Come ti chiami?
My name is Alex. | Me llamo Alex. | Je m'appelle Alex. | Ich heiße Alex. | Mi chiamo Alex.
Nice to meet you. | Mucho gusto. | C'est un plaisir. | Freut mich. | Piacere.
How are you? | ¿Cómo estás? | Comment vas-tu ? | Wie geht es dir? | Come stai?
Very well, thank you. | Muy bien, gracias. | Très bien, merci. | Sehr gut, danke. | Molto bene, grazie.
And you? | ¿Y tú? | Et toi ? | Und dir? | E tu?
Where are you from? | ¿De dónde eres? | D'où viens-tu ? | Woher kommst du? | Di dove sei?
I'm from London. | Soy de Londres. | Je viens de Londres. | Ich komme aus London. | Sono di Londra.
See you later! | ¡Hasta luego! | À plus tard ! | Bis später! | A dopo!`,
  scene: 'You meet someone at a friend’s house.', talk: 't0 m0 t1 m2 t3 m3 t7 m8 t4 m5 t9 m9',
  tips: { es: '“Tú” is for friends and people your age. With strangers and officials, use “usted”.', fr: '“Tu” is for friends and family. With strangers, use “vous”.', de: '“Du” is for friends and family. With strangers, use “Sie”.', it: '“Tu” is for friends and family. With strangers, use “Lei”.' } },
  { title: 'At the café', about: 'Order, ask, pay', text: `
A coffee, please. | Un café, por favor. | Un café, s'il vous plaît. | Einen Kaffee, bitte. | Un caffè, per favore.
What would you like? | ¿Qué desea? | Que désirez-vous ? | Was möchten Sie? | Che cosa desidera?
With milk? | ¿Con leche? | Avec du lait ? | Mit Milch? | Con latte?
Without sugar. | Sin azúcar. | Sans sucre. | Ohne Zucker. | Senza zucchero.
I'd like some water. | Quisiera agua. | Je voudrais de l'eau. | Ich möchte Wasser. | Vorrei dell'acqua.
Anything else? | ¿Algo más? | Autre chose ? | Sonst noch etwas? | Altro?
That's all, thank you. | Eso es todo, gracias. | C'est tout, merci. | Das ist alles, danke. | È tutto, grazie.
The bill, please. | La cuenta, por favor. | L'addition, s'il vous plaît. | Die Rechnung, bitte. | Il conto, per favore.
How much is it? | ¿Cuánto es? | C'est combien ? | Wie viel kostet das? | Quant'è?
Can I pay by card? | ¿Puedo pagar con tarjeta? | Je peux payer par carte ? | Kann ich mit Karte zahlen? | Posso pagare con la carta?`,
  scene: 'A waiter comes to your table.', talk: 't1 m0 t5 m4 t5 m6 m7 m9',
  tips: { es: '“Quisiera” is a softer way to say “I want”. It works for anything you order.', fr: 'Start with “bonjour” before you order. Skipping it sounds abrupt.', de: '“Einen Kaffee” rather than “ein Kaffee”: masculine words change when you order them.', it: '“Un caffè” gets you an espresso. For something longer, ask for “un caffè americano”.' } },
  { title: 'Finding the way', about: 'Ask, then follow the answer', text: `
Where is the station? | ¿Dónde está la estación? | Où est la gare ? | Wo ist der Bahnhof? | Dov'è la stazione?
Excuse me, do you speak English? | Disculpe, ¿habla inglés? | Excusez-moi, parlez-vous anglais ? | Entschuldigung, sprechen Sie Englisch? | Mi scusi, parla inglese?
A little. | Un poco. | Un peu. | Ein bisschen. | Un po'.
Go straight on. | Siga todo recto. | Allez tout droit. | Gehen Sie geradeaus. | Vada dritto.
Turn left. | Gire a la izquierda. | Tournez à gauche. | Biegen Sie links ab. | Giri a sinistra.
Turn right. | Gire a la derecha. | Tournez à droite. | Biegen Sie rechts ab. | Giri a destra.
Is it far? | ¿Está lejos? | C'est loin ? | Ist es weit? | È lontano?
No, five minutes on foot. | No, cinco minutos a pie. | Non, cinq minutes à pied. | Nein, fünf Minuten zu Fuß. | No, cinque minuti a piedi.
I need a map. | Necesito un mapa. | J'ai besoin d'un plan. | Ich brauche einen Stadtplan. | Ho bisogno di una mappa.
Thank you for your help. | Gracias por su ayuda. | Merci pour votre aide. | Danke für Ihre Hilfe. | Grazie per l'aiuto.`,
  scene: 'You stop someone in the street.', talk: 'm1 t2 m0 t3 t4 m6 t7 m9',
  tips: { es: 'Places take “estar”: “¿Dónde está…?” works for anywhere you need to find.', fr: '“Droit” is straight on and “droite” is right. Listen for the final T.', de: 'German splits some verbs. “Biegen … ab” is one verb, “to turn”, with its end at the end.', it: '“Dov’è” is “dove” and “è” run together, and it works for any single place.' } },
  { title: 'Trains and tickets', about: 'Times, platforms, seats', text: `
A ticket to Rome, please. | Un billete a Roma, por favor. | Un billet pour Rome, s'il vous plaît. | Eine Fahrkarte nach Rom, bitte. | Un biglietto per Roma, per favore.
One way or return? | ¿Ida o ida y vuelta? | Aller simple ou aller-retour ? | Einfach oder hin und zurück? | Solo andata o andata e ritorno?
Return, please. | Ida y vuelta, por favor. | Aller-retour, s'il vous plaît. | Hin und zurück, bitte. | Andata e ritorno, per favore.
What time does the train leave? | ¿A qué hora sale el tren? | À quelle heure part le train ? | Wann fährt der Zug ab? | A che ora parte il treno?
At half past nine. | A las nueve y media. | À neuf heures et demie. | Um halb zehn. | Alle nove e mezza.
Which platform? | ¿Qué andén? | Quel quai ? | Welches Gleis? | Quale binario?
Platform four. | Andén cuatro. | Quai quatre. | Gleis vier. | Binario quattro.
Do I have to change? | ¿Tengo que hacer transbordo? | Est-ce que je dois changer ? | Muss ich umsteigen? | Devo cambiare?
No, it's direct. | No, es directo. | Non, c'est direct. | Nein, er fährt direkt. | No, è diretto.
Is this seat free? | ¿Está libre este asiento? | Cette place est libre ? | Ist dieser Platz frei? | È libero questo posto?`,
  scene: 'You’re at the ticket desk.', talk: 'm0 t1 m2 m3 t4 m5 t6 m7 t8',
  tips: { es: 'Times use “las”, because hours are plural: “a las nueve”. One o’clock is the exception: “a la una”.', fr: 'Timetables use the 24-hour clock, so 9:30 in the evening is “21 h 30”.', de: '“Halb zehn” is half past nine, not half past ten: German counts towards the next hour.', it: 'Times use “le”, because hours are plural: “alle nove”. One o’clock is the exception: “all’una”.' } },
  { title: 'Eating out', about: 'Book, choose, enjoy', text: `
A table for two, please. | Una mesa para dos, por favor. | Une table pour deux, s'il vous plaît. | Einen Tisch für zwei, bitte. | Un tavolo per due, per favore.
Do you have a reservation? | ¿Tiene reserva? | Avez-vous une réservation ? | Haben Sie eine Reservierung? | Ha una prenotazione?
Yes, for eight o'clock. | Sí, para las ocho. | Oui, pour huit heures. | Ja, für acht Uhr. | Sì, per le otto.
What do you recommend? | ¿Qué recomienda? | Que recommandez-vous ? | Was empfehlen Sie? | Che cosa consiglia?
The fish is very good. | El pescado está muy bueno. | Le poisson est très bon. | Der Fisch ist sehr gut. | Il pesce è molto buono.
I don't eat meat. | No como carne. | Je ne mange pas de viande. | Ich esse kein Fleisch. | Non mangio carne.
I'm allergic to nuts. | Tengo alergia a los frutos secos. | Je suis allergique aux noix. | Ich bin allergisch gegen Nüsse. | Ho un'allergia alla frutta secca.
Enjoy your meal! | ¡Buen provecho! | Bon appétit ! | Guten Appetit! | Buon appetito!
It was delicious. | Estaba delicioso. | C'était délicieux. | Es war köstlich. | Era delizioso.
I'm hungry. | Tengo hambre. | J'ai faim. | Ich habe Hunger. | Ho fame.`,
  scene: 'You arrive at a restaurant.', talk: 'm0 t1 m2 m3 t4 t7 m8',
  tips: { es: 'In Spanish you have hunger: “tengo hambre”. Thirst, cold and heat work the same way.', fr: 'In French you have hunger: “j’ai faim”. Thirst, cold and heat work the same way.', de: 'Say no to a thing with “kein”: “kein Fleisch”, no meat.', it: 'In Italian you have hunger: “ho fame”. Thirst, cold and heat work the same way.' } },
  { title: 'Buying a jacket', about: 'Sizes, prices, decisions', text: `
Can I help you? | ¿Puedo ayudarle? | Je peux vous aider ? | Kann ich Ihnen helfen? | Posso aiutarla?
I'm just looking. | Solo estoy mirando. | Je regarde seulement. | Ich schaue mich nur um. | Sto solo guardando.
I'm looking for a jacket. | Busco una chaqueta. | Je cherche une veste. | Ich suche eine Jacke. | Cerco una giacca.
What size? | ¿Qué talla? | Quelle taille ? | Welche Größe? | Che taglia?
Medium, I think. | La mediana, creo. | Taille moyenne, je crois. | Größe M, glaube ich. | La media, credo.
Can I try it on? | ¿Puedo probármela? | Je peux l'essayer ? | Kann ich sie anprobieren? | Posso provarla?
It's too small. | Es demasiado pequeña. | Elle est trop petite. | Sie ist zu klein. | È troppo piccola.
Do you have a bigger one? | ¿Tiene una más grande? | Vous en avez une plus grande ? | Haben Sie eine größere? | Ne ha una più grande?
It's too expensive. | Es demasiado cara. | Elle est trop chère. | Sie ist zu teuer. | È troppo cara.
I'll take it. | Me la llevo. | Je la prends. | Ich nehme sie. | La prendo.`,
  scene: 'A shop assistant walks over.', talk: 't0 m2 t3 m4 m5 m6 m7 m9',
  tips: { es: 'A jacket is feminine, so everything about it is too: “pequeña”, “cara”, “la”.', fr: 'A jacket is feminine, so everything about it is too: “petite”, “chère”, “la”.', de: 'A jacket is feminine, so “it” becomes “sie”: “Ich nehme sie”.', it: 'A jacket is feminine, so everything about it is too: “piccola”, “cara”, “la”.' } },
  { title: 'Making plans', about: 'Invite, agree, turn up', text: `
What are you doing tonight? | ¿Qué haces esta noche? | Tu fais quoi ce soir ? | Was machst du heute Abend? | Che fai stasera?
Nothing special. | Nada especial. | Rien de spécial. | Nichts Besonderes. | Niente di speciale.
Do you want to go to the cinema? | ¿Quieres ir al cine? | Tu veux aller au cinéma ? | Willst du ins Kino gehen? | Vuoi andare al cinema?
Good idea! | ¡Buena idea! | Bonne idée ! | Gute Idee! | Buona idea!
What time shall we meet? | ¿A qué hora quedamos? | On se retrouve à quelle heure ? | Wann treffen wir uns? | A che ora ci vediamo?
At seven, in front of the cinema. | A las siete, delante del cine. | À sept heures, devant le cinéma. | Um sieben, vor dem Kino. | Alle sette, davanti al cinema.
I can't today. | Hoy no puedo. | Je ne peux pas aujourd'hui. | Ich kann heute nicht. | Oggi non posso.
Maybe tomorrow. | Quizás mañana. | Peut-être demain. | Vielleicht morgen. | Forse domani.
Sorry, I'm late. | Perdón, llego tarde. | Pardon, je suis en retard. | Entschuldigung, ich bin spät dran. | Scusa, sono in ritardo.
No problem. | No pasa nada. | Pas de problème. | Kein Problem. | Nessun problema.`,
  scene: 'A friend calls you.', talk: 't0 m1 t2 m3 m4 t5 m8 t9',
  tips: { es: '“Quedar” is the everyday verb for arranging to meet in Spain.', fr: 'In speech, “on” usually replaces “nous” for “we”.', de: 'After a time phrase the verb stays second, so “heute kann ich nicht” is right too.', it: '“Ci vediamo” means “we see each other”. On its own it also works as goodbye.' } },
  { title: 'When things go wrong', about: 'Get help, stay calm', text: `
I don't understand. | No entiendo. | Je ne comprends pas. | Ich verstehe nicht. | Non capisco.
Could you repeat that, please? | ¿Puede repetir, por favor? | Pouvez-vous répéter, s'il vous plaît ? | Können Sie das bitte wiederholen? | Può ripetere, per favore?
More slowly, please. | Más despacio, por favor. | Plus lentement, s'il vous plaît. | Langsamer, bitte. | Più lentamente, per favore.
I need help. | Necesito ayuda. | J'ai besoin d'aide. | Ich brauche Hilfe. | Ho bisogno di aiuto.
I've lost my phone. | He perdido mi teléfono. | J'ai perdu mon téléphone. | Ich habe mein Handy verloren. | Ho perso il telefono.
Where did you last see it? | ¿Dónde lo vio por última vez? | Où l'avez-vous vu la dernière fois ? | Wo haben Sie es zuletzt gesehen? | Dove l'ha visto l'ultima volta?
On the bus. | En el autobús. | Dans le bus. | Im Bus. | Sull'autobus.
Is there a pharmacy near here? | ¿Hay una farmacia cerca de aquí? | Y a-t-il une pharmacie près d'ici ? | Gibt es hier in der Nähe eine Apotheke? | C'è una farmacia qui vicino?
My stomach hurts. | Me duele el estómago. | J'ai mal au ventre. | Ich habe Bauchschmerzen. | Mi fa male lo stomaco.
Call a doctor! | ¡Llame a un médico! | Appelez un médecin ! | Rufen Sie einen Arzt! | Chiami un medico!`,
  scene: 'You find a police officer.', talk: 'm3 m4 t5 m1 t5 m6',
  tips: { es: 'In most of Europe, 112 is the emergency number, and operators often speak English.', fr: 'In most of Europe, 112 is the emergency number, and operators often speak English.', de: 'In most of Europe, 112 is the emergency number, and operators often speak English.', it: 'In most of Europe, 112 is the emergency number, and operators often speak English.' } },
];

export const COURSE = UNITS.map((u, n) => ({
  n, title: u.title, about: u.about, scene: u.scene, tips: u.tips,
  phrases: u.text.trim().split('\n').map((line, i) => ({ id: `${n}-${i}`, unit: n, ...Object.fromEntries(line.split('|').map((t, c) => [COLS[c], t.trim()])) })),
  talk: u.talk.split(' ').map((x) => ({ who: x[0] === 'm' ? 'me' : 'them', i: Number(x.slice(1)) })),
}));
export const PHRASES = COURSE.flatMap((u) => u.phrases);
// Phrases from your own packs, and the cards of the Spanish levels, kept beside the course so lessons and reviews treat them alike.
let own = [];
export const setOwn = (list) => { own = list; };
let more = { find: () => null, words: [] };
export const addCards = (source) => { more = source; };
export const phrase = (id) => PHRASES.find((p) => p.id === id) || own.find((p) => p.id === id) || more.find(id);
/** Everything that has this column filled in: the course, the words of the levels, and packs in that language. */
export const known = (col) => [...own.filter((p) => p[col]), ...PHRASES, ...more.words.filter((p) => p[col])];
