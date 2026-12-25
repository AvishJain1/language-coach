// Everything that can come round again in a review besides the everyday phrases: words and grammar from the levels, MYP grammar, and tense drills.
import { addCards } from './course.js';
import { UNITS } from './ladder.js';
import { PHASES } from './es-myp.js';
import { drillCard } from './drills.js';

const words = UNITS.flatMap((u) => u.words.map((w) => ({ ...w, level: u.level })));
const cards = new Map([...words.map((w) => [w.id, w]), ...[...UNITS, ...PHASES].flatMap((u) => u.grammars.flatMap((g) => g.items.map((i) => [i.id, { ...i, kind: 'pick', mode: 'grammar', title: g.title }])))]);
export const installCards = () => addCards({ find: (id) => cards.get(id) || (/^(spot|ctx|conj|turn):/.test(id) ? drillCard(id) : null), words });
installCards();
