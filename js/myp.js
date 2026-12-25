// The MYP track: Language Acquisition phases 1 to 6, practised against the four criteria, with a self-check in plain words that you can rewrite.
import { $, $$, h, icon, sheet, toast } from './ui.js';
import { S, store, go, chrome, pct, worked, RING } from './common.js';
import { PHASES, CRITERIA, BANDS } from './es-myp.js';
import { SKILLS, PASS, scoreMyp } from './ladder.js';
import { TENSES } from './verbs.js';
import { textType } from './marking.js';
import { shuffle, earn } from './coach.js';
import { begin } from './run.js';
import { openTask } from './studio.js';
import { lesson } from './levels.js';

const phaseOf = (id) => PHASES.find((p) => p.id === id);
const bands = (k) => S().myp.rubric[k] || CRITERIA[k].bands;
const got = (p, act) => S().myp.best[p]?.[act];
const DO = { listen: (p) => `Hear “${p.listen.title}” and answer questions about it.`, read: (p) => `Read “${p.read.title}” and answer questions about it.`, speak: () => 'Talk about a picture, out loud.', write: (p) => { const t = textType(p.write.type).name; return `Write ${t}, ${p.write.min} to ${p.write.max} words.`; } };

export function mypPage(id = S().myp.phase) {
  const p = phaseOf(id); if (!p) { go('myp'); return; } const s = S(); if (s.myp.phase !== id) store.update((x) => { x.myp.phase = id; }); const n = id[1]; const mark = (ph, k) => s.myp.self[ph]?.[k];
  chrome(h`<h1>MYP Spanish</h1><p class="lead">Language Acquisition, phases 1 to 6: the grammar each one expects, then a task for each of the four criteria. Your teacher can tell you which phase you're in.</p>
    <nav class="rungs" aria-label="Phases">${PHASES.map((x) => h`<button type="button" data-my="phase:${x.id}" aria-pressed="${x.id === id}">Phase ${x.id[1]}</button>`)}</nav>
    <h2 class="phase">${p.about}</h2><p class="lead">Roughly ${p.cefr} on the CEFR scale.</p>
    <ul class="goals">${p.can.map((c) => { const ok = (got(id, c.skill) ?? 0) >= PASS; return h`<li class="${ok ? 'ok' : ''}">${ok ? icon('check') : RING}<div>${c.text}<span>${SKILLS[c.skill]}</span></div></li>`; })}</ul>
    <h2 class="sec">Grammar for this phase</h2><div class="cards">${p.grammars.map((g, i) => { const x = got(id, `g${i}`); return h`<a href="#/myp/${id}/grammar/${i}"><b>${g.title}</b><span>The rule, then ${g.items.length} questions.</span>${x === undefined ? '' : h`<em>${x >= PASS ? icon('check') : ''}${pct(x)}</em>`}</a>`; })}<a href="#/drill/mix/${id}"><b>Tense drills</b><span>${p.drill.map((t) => TENSES[t][0].toLowerCase()).join(', ').replace(/^./, (c) => c.toUpperCase())}.</span></a></div>
    <h2 class="sec">Tasks</h2><div class="cards">${Object.keys(CRITERIA).map((k) => { const x = got(id, k); const m = mark(id, k); return h`<a href="#/myp/${id}/${k}"><b>Criterion ${CRITERIA[k].letter}: ${CRITERIA[k].name.toLowerCase()}</b><span>${DO[k](p)}${m ? ` You gave yourself ${m} out of 8.` : ''}</span>${x === undefined ? '' : h`<em>${x >= PASS ? icon('check') : ''}${pct(x)}</em>`}</a>`; })}</div>
    <h2 class="sec">Your marks</h2><p class="lead">After each task you give yourself a mark out of 8. ${Object.values(s.myp.self).some((x) => Object.keys(x).length) ? 'The bars show the mark, phase by phase.' : 'They\'ll appear here.'}</p>
    <div class="scroll"><table class="marks"><thead><tr><td></td>${PHASES.map((x) => h`<th scope="col">Phase ${x.id[1]}</th>`)}</tr></thead><tbody>${Object.keys(CRITERIA).map((k) => h`<tr><th scope="row">${CRITERIA[k].letter} ${CRITERIA[k].name}</th>${PHASES.map((x) => { const m = mark(x.id, k); return h`<td>${m ? h`<span class="bar"><i style="height:${(m / 8) * 100}%"></i></span>${m}` : h`<span class="none" aria-label="No mark yet"></span>`}</td>`; })}</tr>`)}</tbody></table></div>
    <h2 class="sec">The rubric</h2><p class="lead">What each mark means, in plain words. Rewrite any line so it sounds like you or your teacher.</p><div class="row wrap pairs">${Object.keys(CRITERIA).map((k) => h`<button type="button" class="btn" data-my="rubric:${k}">${CRITERIA[k].letter} ${CRITERIA[k].name}${s.myp.rubric[k] ? ' (yours)' : ''}</button>`)}</div>
    <p class="tip after">Every text, question and rubric here was written for Parley. It isn't connected with the IB or endorsed by it, and a mark you give yourself isn't an MYP grade. This is phase ${n} as Parley sees it, so check with your school what it expects.</p>`, 'myp');
}
const save = (id, act, n = 5) => (score) => { let r; store.update((s) => { r = scoreMyp(s, id, act, score); if (r.pts) { earn(s, r.pts); worked(s, n); } }); return r; };
export function mypTask(id, act, i) {
  const p = phaseOf(id); const back = [`myp/${id}`, `Phase ${id?.[1]}`]; if (!p) { go('myp'); return; }
  if (act === 'grammar') { const g = p.grammars[i]; if (!g) { go(back[0]); return; } lesson(g, `Phase ${id[1]} grammar`, back, () => begin(`myp:${id}:g${i}`, [], shuffle(g.items).map((x) => ({ kind: 'pick', id: x.id })), ({ score }) => { store.update((s) => { scoreMyp(s, id, `g${i}`, score); }); return { home: back, next: p.grammars[+i + 1] ? [`myp/${id}/grammar/${+i + 1}`, p.grammars[+i + 1].title] : [`drill/mix/${id}`, 'Tense drills'] }; })); return; }
  if (!CRITERIA[act]) { go(back[0]); return; } const keys = Object.keys(CRITERIA); const next = keys[keys.indexOf(act) + 1]; const key = `myp-${id}`;
  openTask({ skill: act, unit: p, label: `Phase ${id[1]}, criterion ${CRITERIA[act].letter}`, level: p.cefr, back, onScore: (score) => ({ pts: save(id, act)(score).pts, next: next ? [`myp/${id}/${next}`, `Criterion ${CRITERIA[next].letter}`] : back }),
    rubric: { letter: CRITERIA[act].letter, name: CRITERIA[act].name, bands: bands(act), value: S().myp.self[id]?.[act] || null, save: (m) => store.update((s) => { (s.myp.self[id] ||= {})[act] = m; }) },
    draft: act === 'write' ? { text: S().cefr.drafts[key], save: (t) => store.update((s) => { s.cefr.drafts[key] = t; }) } : null });
}
function editRubric(k) {
  const c = CRITERIA[k]; const mine = !!S().myp.rubric[k];
  const sh = sheet({ title: `Criterion ${c.letter}: ${c.name.toLowerCase()}`, className: 'wide', body: h`<form id="rf"><p class="muted">Say what each mark looks like in your own work. It's kept on this device.</p>${bands(k).map((t, i) => h`<label class="field"><span>${BANDS[i]}</span><textarea name="b${i}" rows="3" required>${t}</textarea></label>`)}</form>`, foot: h`${mine ? h`<button class="btn" type="button" data-orig>Put the original back</button>` : h`<button class="btn" type="button" data-close>Cancel</button>`}<button class="btn primary" form="rf">Save</button>` });
  $('form', sh.el).addEventListener('submit', (e) => { e.preventDefault(); const l = $$('textarea', sh.el).map((t) => t.value.trim()); if (l.some((x) => !x)) return; store.update((s) => { if (l.every((x, i) => x === c.bands[i])) delete s.myp.rubric[k]; else s.myp.rubric[k] = l; }); sh.close(); mypPage(); toast('Rubric saved'); });
  $('[data-orig]', sh.el)?.addEventListener('click', () => { store.update((s) => { delete s.myp.rubric[k]; }); sh.close(); mypPage(); toast('The original is back'); });
}
export function mypClick(t) {
  const [what, x] = (t.dataset.my || '').split(':'); if (!x) return false; if (what === 'rubric') { editRubric(x); return true; }
  store.update((s) => { s.myp.phase = x; }); const y = scrollY; go('myp'); scrollTo(0, y); $(`[data-my="phase:${x}"]`)?.focus({ preventScroll: true }); return true;
}
