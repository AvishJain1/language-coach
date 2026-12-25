// Reads the course files, which are plain text so they're easy to write and check. Pure logic, no DOM.
//   # id | title | about            starts a unit
//   can L | text                    a can-do goal: L listening, S speaking, R reading, W writing
//   == words                        es = en = example
//   == grammar | title              text; "* es = en" examples; "? sentence with ___ | right / wrong / wrong | why"
//   == listen | title               text, or "A: ..." and "B: ..."; "? question | right / wrong / wrong | why"; "~ a line to write down"
//   == speak | picture              "> a line to say"; "@ question = english | words to aim for | key ; key/other key"; "= model answer"
//   == read | title                 text; "? ..." as above
//   == write | type | min-max | tenses | word ; word    the task in English; "= model answer", a line each
//   ! question | words | a possible answer    an open question, in listen and read. A choice question can end with "| how" when it's about how the text works.
export const SKILLS = { L: 'listen', S: 'speak', R: 'read', W: 'write' };
const parts = (l, sep = ' | ') => l.split(sep).map((x) => x.trim());
export function parse(text, level = (id) => id.split('-')[0]) {
  const out = []; let u; let sec; let at = 0; const bad = (l, why) => { throw new Error(`Line ${at}, ${why}: ${l}`); };
  const quiz = (l) => { const [q, o, why, kind] = parts(l.slice(2)); const opts = o ? parts(o, ' / ') : []; if (!why || opts.length < 2 || new Set(opts).size !== opts.length || (kind && kind !== 'how')) bad(l, 'needs a question, answers and a reason'); return { q, opts, why, ...(kind ? { kind } : {}) }; };
  for (const raw of text.split('\n')) {
    at += 1; const l = raw.trim(); if (!l) { if (sec?.gap) sec.gap(); continue; }
    if (l.startsWith('# ')) { const [id, title, about] = parts(l.slice(2)); if (!about) bad(l, 'a unit needs an id, a title and a line about it'); u = { id, level: level(id), title, about, can: [], grammars: [] }; out.push(u); sec = null; continue; }
    if (!u) bad(l, 'nothing to add this to');
    if (l.startsWith('can ')) { const [k, t] = parts(l.slice(4)); if (!SKILLS[k] || !t) bad(l, 'not a goal'); u.can.push({ skill: SKILLS[k], text: t }); continue; }
    if (l.startsWith('== ')) {
      const [kind, ...x] = parts(l.slice(3));
      if (kind === 'words') { u.words = []; sec = { kind, to: u.words }; }
      else if (kind === 'grammar') { sec = { kind, to: { title: x[0], body: [], items: [] } }; u.grammars.push(sec.to); u.grammar ||= sec.to; }
      else if (kind === 'listen') { u.listen = { title: x[0], lines: [], qs: [], open: [], dictate: [] }; sec = { kind, to: u.listen }; }
      else if (kind === 'read') { u.read = { title: x[0], text: [], qs: [], open: [] }; sec = { kind, to: u.read }; }
      else if (kind === 'speak') { u.speak = { say: [], open: null, picture: x[0] || null }; sec = { kind, to: u.speak }; }
      else if (kind === 'write') { const [min, max] = (x[1] || '').split('-').map(Number); if (!min || !max) bad(l, 'needs a word range'); u.write = { type: x[0], min, max, tenses: x[2] ? x[2].split(' ').filter(Boolean) : [], vocab: x[3] ? parts(x[3], ' ; ') : [], task: [], model: '' }; sec = { kind, to: u.write, gap: () => {} }; }
      else bad(l, 'not a section'); continue;
    }
    if (!sec) bad(l, 'outside a section'); const { kind, to } = sec; const c = l.slice(0, 2); const rest = l.slice(2);
    if (kind === 'words') { const [es, en, ex] = parts(l, ' = '); if (!ex) bad(l, 'needs Spanish, English and an example'); to.push({ id: `${u.id}:w${to.length}`, unit: u.id, es, en, ex }); }
    else if (c === '? ') { const q = quiz(l); if (kind === 'grammar') to.items.push({ id: `${u.id}:g${u.grammars.reduce((n, g) => n + g.items.length, 0)}`, ...q }); else to.qs.push(q); }
    else if (c === '! ') { const [q, min, model] = parts(rest); if (!model) bad(l, 'needs a question, a number and an answer'); to.open.push({ q, min: +min, model }); }
    else if (kind === 'grammar') { if (c === '* ') { const [es, en] = parts(rest, ' = '); if (!en) bad(l, 'an example needs English'); to.body.push({ es, en }); } else to.body.push({ p: l }); }
    else if (kind === 'listen') { if (c === '~ ') to.dictate.push(rest); else { const m = l.match(/^([A-Z]): (.*)$/); to.lines.push(m ? { who: m[1], text: m[2] } : { who: '', text: l }); } }
    else if (kind === 'read') to.text.push(l);
    else if (kind === 'speak') {
      if (c === '> ') to.say.push(rest); else if (c === '@ ') { const [q, min, keys] = parts(rest); const [ask, en] = parts(q, ' = '); if (!en || !+min || !keys) bad(l, 'needs a question, a length and keys'); to.open = { ask, en, min: +min, keys: parts(keys, ' ; ').filter(Boolean), model: '' }; }
      else if (c === '= ') to.open.model = to.open.model ? `${to.open.model} ${rest}` : rest; else bad(l, 'not part of speaking');
    } else if (kind === 'write') { if (l[0] === '=') to.model += `${to.model ? '\n' : ''}${l.slice(1).trim()}`; else to.task.push(l); }
  }
  return out;
}
/** Everything a unit says in Spanish, for checking that its words are really used. */
export const spanishIn = (u) => [u.words?.map((w) => w.ex), u.grammars.flatMap((g) => [g.body.map((b) => b.es), g.items.map((i) => i.q.replace('___', i.opts[0]))]), u.listen?.lines.map((l) => l.text), u.listen?.dictate, u.speak?.say, u.speak?.open?.ask, u.speak?.open?.model, u.read?.title, u.read?.text, u.write?.model].flat(2).filter(Boolean).join('\n');
