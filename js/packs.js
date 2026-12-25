// Your own packs of phrases: reading them from text, sharing them as files. Pure logic, no DOM.
import { uid } from './dates.js';
import { LANGS } from './course.js';

/** One phrase a line: English | translation. Tabs, =, ; and commas work too, if the line has exactly one. Pasting from a spreadsheet gives tabs. */
export function readLines(text) {
  const good = []; const bad = []; const seen = new Set();
  text.replace(/^\uFEFF/, '').split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return; let parts;
    for (const sep of ['|', '\t', ' = ', '=', ';', ',']) { const p = line.split(sep).map((x) => x.trim().replace(/^"(.*)"$/, '$1')); if (p.length > 1) { parts = sep === '\t' ? p.slice(0, 2) : p; break; } }
    if (parts?.length !== 2 || !parts[0] || !parts[1] || parts.some((x) => x.length > 200)) { bad.push(i + 1); return; }
    const key = parts.join('\n').toLowerCase(); if (seen.has(key)) return; seen.add(key); good.push(parts);
  });
  return { good, bad };
}
export const toLines = (pack) => pack.phrases.map((p) => `${p.en} | ${p.text}`).join('\n');
/** Phrases that haven't changed keep their id, and with it how well you know them. */
export const withPhrases = (pack, rows) => { const old = [...pack.phrases]; const take = (f) => { const i = old.findIndex(f); return i < 0 ? null : old.splice(i, 1)[0].id; }; const same = rows.map(([en, text]) => take((p) => p.en === en && p.text === text)); return { ...pack, phrases: rows.map(([en, text], i) => ({ id: same[i] || take((p) => p.en === en || p.text === text) || `own-${uid()}`, en, text })) }; };
export const makePack = (lang, title, rows) => withPhrases({ id: uid(), lang, title, phrases: [] }, rows);

/** Packs flattened into course-style phrases. */
export const asPhrases = (packs) => packs.flatMap((k) => k.phrases.map((p) => ({ id: p.id, unit: `own-${k.id}`, en: p.en, [k.lang]: p.text })));
export const SIZE = 5;
export const lessonsIn = (pack) => Array.from({ length: Math.ceil(pack.phrases.length / SIZE) }, (_, i) => pack.phrases.slice(i * SIZE, (i + 1) * SIZE).map((p) => p.id));

export const packFile = (k) => JSON.stringify({ parley: 'pack', lang: k.lang, title: k.title, phrases: k.phrases.map((p) => [p.en, p.text]) }, null, 1);
/** A pack file, or plain text in the shape above. Throws when there's nothing usable. */
export function openPack(text, lang, name = 'My pack') {
  let d = null; try { d = JSON.parse(text); } catch { /* plain text, then */ }
  if (d) { if (d.parley !== 'pack' || !Object.hasOwn(LANGS, d.lang) || !Array.isArray(d.phrases)) throw new Error('not a pack'); const rows = d.phrases.filter((r) => Array.isArray(r) && r.length === 2 && r.every((x) => typeof x === 'string' && x.trim() && x.length <= 200)); if (!rows.length) throw new Error('empty'); return makePack(d.lang, String(d.title || name).slice(0, 60), rows); }
  const { good } = readLines(text); if (!good.length) throw new Error('empty'); return makePack(lang, name.slice(0, 60), good);
}

/** A ready-made pack of small words the course doesn't teach on their own. */
export const STARTER = { lang: 'es', title: 'Spanish starter words', text: `
Yes | Sí
No | No
Please | Por favor
Thank you | Gracias
You're welcome | De nada
Excuse me | Disculpe
Hello | Hola
Goodbye | Adiós
Good afternoon | Buenas tardes
Good night | Buenas noches
One, two, three | Uno, dos, tres
Four, five, six | Cuatro, cinco, seis
Seven, eight, nine, ten | Siete, ocho, nueve, diez
Today | Hoy
Yesterday | Ayer
Now | Ahora
Always | Siempre
Never | Nunca
Here | Aquí
There | Allí
The house | La casa
The street | La calle
The water | El agua
The friend | El amigo
I want | Quiero
I have | Tengo
I can | Puedo
I like it | Me gusta
I don't like it | No me gusta
I don't know | No lo sé` };
