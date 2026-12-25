// Marks spoken and written Spanish with plain rules. Pure logic, no DOM.
import { bare, distance } from './coach.js';
import { TENSES } from './verbs.js';
import { findTenses } from './spotting.js';

const NUM = { 0: 'cero', 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez', 11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce', 15: 'quince', 16: 'dieciseis', 17: 'diecisiete', 18: 'dieciocho', 19: 'diecinueve', 20: 'veinte', 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 100: 'cien' };
export const split = (t) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const norm = (w) => { const b = bare(w).trim(); return NUM[b] || b; };
/** Same word for the ear: accents don't count, nor do letters that sound alike (b/v, silent h, ll/y, s/z/soft c). */
const ear = (w) => norm(w).replace(/h/g, (x, i, all) => (all[i - 1] === 'c' ? x : '')).replace(/v/g, 'b').replace(/ll/g, 'y').replace(/z|c(?=[ei])/g, 's').replace(/qu(?=[ei])/g, 'k').replace(/c(?!h)/g, 'k').replace(/g(?=[ei])/g, 'j').replace(/x/g, 's');
/** Lines two word lists up. Gives each wanted word a state: right, near, wrong (with what was said) or missing, and lists extra words. */
export function align(target, said, { byEar = false } = {}) {
  const a = split(target); const b = split(said); const key = byEar ? ear : norm; const ka = a.map(key); const kb = b.map(key); const cost = (i, j) => { if (ka[i] === kb[j]) return 0; const d = distance(ka[i], kb[j]); return ka[i].length > 3 && d <= (ka[i].length > 7 ? 2 : 1) ? 0.4 : d < Math.max(ka[i].length, kb[j].length) * 0.67 ? 1 : 1.5; };
  const T = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (__, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) T[i][j] = Math.min(T[i - 1][j - 1] + cost(i - 1, j - 1), T[i - 1][j] + 1, T[i][j - 1] + 1);
  const out = []; const extra = []; let i = a.length; let j = b.length;
  while (i || j) { const c = i && j ? cost(i - 1, j - 1) : 9; if (i && j && Math.abs(T[i][j] - T[i - 1][j - 1] - c) < 1e-9) { out.unshift({ word: a[i - 1], state: c === 0 ? 'right' : c < 1 ? 'near' : 'wrong', ...(c ? { said: b[j - 1] } : {}) }); i -= 1; j -= 1; } else if (i && Math.abs(T[i][j] - T[i - 1][j] - 1) < 1e-9) { out.unshift({ word: a[i - 1], state: 'missing' }); i -= 1; } else { extra.unshift(b[j - 1]); j -= 1; } }
  const got = out.reduce((n, x) => n + ({ right: 1, near: 0.8 }[x.state] || 0), 0); return { words: out, extra, score: a.length ? Math.max(0, (got - Math.min(extra.length, a.length) * 0.1) / a.length) : 0 };
}
/** The browser gives several guesses at what was said. Use the kindest. */
export const bestOf = (target, guesses) => guesses.map((g) => ({ heard: g, ...align(target, g, { byEar: true }) })).sort((x, y) => y.score - x.score)[0];
/** Typed dictation. Accents matter a little: the word counts, and is pointed out. */
export function dictation(target, typed) { const r = align(target, typed); r.words.forEach((w, i, l) => { if (w.state !== 'right') return; const mine = split(typed).filter((x) => norm(x) === norm(w.word)); void i; void l; if (mine.length && !mine.some((x) => x.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === w.word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''))) w.accent = true; }); const slips = r.words.filter((w) => w.accent).length; return { ...r, slips, score: Math.max(0, r.score - (slips * 0.1) / r.words.length * 2) }; }

const has = (text, key) => key.split('/').some((k) => { const w = bare(k); return ` ${bare(text)} `.includes(w.endsWith('*') ? ` ${w.slice(0, -1)}` : ` ${w} `); });
/** A spoken or free answer: long enough, and does it touch each point? keys are "a/b" groups where any will do, and * matches any ending. */
export function checkTalk(text, { min = 6, keys = [] }) { const n = split(text).length; const points = keys.map((k) => ({ key: k, met: has(text, k) })); const len = Math.min(1, n / min); const met = keys.length ? points.filter((p) => p.met).length / keys.length : 1; return { words: n, min, points, score: n ? len * 0.4 + met * 0.6 : 0 }; }

const TYPES = {
  email: { name: 'an email', parts: [['a greeting', /^\s*(¡?hola|querid[oa]s?|estimad[oa]s?|buen[oa]s)/iu], ['a sign-off', /(saludos|abrazo|besos|hasta (pronto|luego)|atentamente|cordialmente|un saludo|gracias)[^\n]*\n?[^\n]*\s*$/iu]] },
  letter: { name: 'a formal letter', parts: [['a formal greeting', /^\s*(estimad[oa]s?|muy señor)/iu], ['a formal sign-off', /(atentamente|cordialmente|un cordial saludo|reciba)[^\n]*\n?[^\n]*\s*$/iu]] },
  blog: { name: 'a blog post', parts: [['a title on its own line', /^[^\n]{3,90}\n/u], ['words to your readers', /(¿|vosotros|ustedes|lectores|os |amigos|comentario|contadme|cuéntame|cuéntenme|y tú|y vosotros)/iu]] },
  article: { name: 'an article', parts: [['a title on its own line', /^[^\n]{3,90}\n/u], ['more than one paragraph', /\S\s*\n+[^\n]+\n+\s*\S/u]] },
  diary: { name: 'a diary entry', parts: [['an opening such as “Querido diario” or the date', /^\s*(querido diario|(lunes|martes|miércoles|jueves|viernes|sábado|domingo)|\d)/iu]] },
  review: { name: 'a review', parts: [['a title on its own line', /^[^\n]{3,90}\n/u], ['a recommendation', /(recomiend|merece la pena|vale la pena|no te lo pierdas|recomendable|recomendar)/iu]] },
  speech: { name: 'a speech', parts: [['a word to the audience', /^\s*(¡?buen[oa]s|querid[oa]s|compañer|¡?hola|estimad)/iu], ['a thank you at the end', /gracias[^\n]*\s*$/iu]] },
  essay: { name: 'an essay', parts: [['more than one paragraph', /\S\s*\n+\s*\S/u], ['linking words', /(sin embargo|además|por un lado|en cambio|por lo tanto|en conclusión|no obstante|aunque|por otro lado|en definitiva)/iu]] },
  story: { name: 'a story', parts: [] }, message: { name: 'a short message', parts: [] },
};
export const textType = (k) => TYPES[k] || TYPES.message;
/** Checks a piece of writing against its task: { min, max, tenses: [], vocab: [], need, type }. Every check comes with what to do about it. */
export function checkWriting(text, task) {
  const n = split(text).length; const found = findTenses(text); const checks = []; const add = (kind, ok, label, note, part = ok ? 1 : 0) => checks.push({ kind, ok, label, note, part });
  add('length', n >= task.min && n <= (task.max || 9999), n === 1 ? '1 word' : `${n} words`, n < task.min ? `Aim for at least ${task.min}. ${task.min - n} to go.` : n > (task.max || 9999) ? `Try to keep it under ${task.max}.` : `Within ${task.min} to ${task.max}.`, n < task.min ? n / task.min : n > (task.max || 9999) ? Math.max(0.5, task.max / n) : 1);
  // "pret" asks for one verb in that tense, and "cmd*3" for three.
  for (const x of task.tenses || []) {
    const [t, k = 1] = x.split('*'); const l = found[t] || []; const cmd = t === 'cmd'; const list = `Found: ${l.slice(0, 6).join(', ')}.`; const name = `${TENSES[t][0].toLowerCase()} (${TENSES[t][1]})`; const count = ['', 'one', 'two', 'three', 'four'][k];
    add('tense', l.length >= k, cmd ? (k > 1 ? `At least ${count} different commands` : 'A command') : `A verb in the ${TENSES[t][0].toLowerCase()}`, l.length >= k ? list : `${l.length ? `${list} ` : ''}Add ${l.length ? 'more, up to' : 'at least'} ${count} ${cmd ? `${k > 1 ? 'different commands' : 'command'} (imperativo), such as “mira” or “no corras”` : `verb${k > 1 ? 's' : ''} in the ${name}`}.`, Math.min(1, l.length / k));
  }
  if (task.vocab?.length) { const need = task.need || Math.min(3, task.vocab.length); const used = task.vocab.filter((k) => has(text, k)); const show = (k) => k.split('/')[0].replace('*', ''); add('vocab', used.length >= need, used.length < need ? `${used.length} of ${need} words from the unit` : `${used.length} words from the unit`, used.length >= need ? `Used: ${used.map(show).join(', ')}.` : `Try some of these: ${task.vocab.filter((k) => !used.includes(k)).map(show).join(', ')}.`, Math.min(1, used.length / need)); }
  for (const [label, r] of textType(task.type).parts) add('form', r.test(text.trim()), label[0].toUpperCase() + label.slice(1), r.test(text.trim()) ? `That's right for ${textType(task.type).name}.` : `${textType(task.type).name[0].toUpperCase()}${textType(task.type).name.slice(1)} needs ${label}.`);
  const said = new Set(split(text).map(bare)); if (n >= 12) { const v = said.size / n; if (v < 0.4) add('range', false, 'The same words come up a lot', 'Swap a few for different ones.', 0.4); }
  const body = checks.reduce((x, c) => x + c.part, 0) / checks.length; return { words: n, checks, score: n < 3 ? 0 : Math.min(body, n < task.min / 2 ? 0.4 : 1) };
}
