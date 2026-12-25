// What every screen shares: the saved state, moving between pages, the voice, and the frame around a page.
import { $, $$, h, render, icon } from './ui.js';
import { createStore } from './store.js';
import { LANGS } from './course.js';
import { emptyState, migrate } from './coach.js';
import { todayKey } from './dates.js';
import { canSpeak, speak } from './speech.js';

export const store = createStore({ key: 'parley.v1', empty: emptyState, migrate });
export const S = () => store.get();
export const L = () => LANGS[S().lang];
/** The accent to speak and listen in. Spanish can be from Spain or Mexico. */
export const tag = () => (S().lang === 'es' ? S().settings.accent : L().tag);
export const app = $('#app');
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const pct = (x) => `${Math.round(x * 100)}%`;
let router = () => {};
export const onRoute = (f) => { router = f; };
export const go = (path) => { if (location.hash !== `#/${path}`) history.pushState(null, '', `#/${path}`); scrollTo(0, 0); router(); };
export const say = (text, slow = S().settings.slow) => speak(text, tag(), slow);
export const hear = (text, cls = '') => (canSpeak(tag()) ? h`<button type="button" class="hear ${cls}" data-say="${text}" aria-label="Hear it">${icon('sound')}</button>` : '');
/** Counts work done today towards the goal. */
export const worked = (s, n = 1) => { s.days[todayKey()] = (s.days[todayKey()] || 0) + n; };

const TABS = [['', 'Course'], ['tenses', 'Tenses'], ['myp', 'MYP'], ['scenes', 'Everyday']];
export function chrome(body, tab = null) {
  render(app, h`<div class="shell room"><header class="top"><a class="brand" href="#/">Parley</a><button class="lang" id="lang" aria-label="Change language">${L().own}${icon('down')}</button><a class="icon-btn" id="book" href="#/phrases" aria-label="Phrasebook">${icon('book')}</a><button class="icon-btn" id="settings" aria-label="Settings">${icon('gear')}</button></header>
    ${S().lang === 'es' && tab !== null ? h`<nav class="tabs" aria-label="Spanish">${TABS.map(([p, n]) => h`<a href="#/${p}" ${tab === p ? h`aria-current="page"` : ''}>${n}</a>`)}</nav>` : ''}<main>${body}</main></div>`);
}
/** The bar over a lesson: a way out, and how far along you are or what this is. */
export const head = (part, label = '') => h`<header class="ltop"><button class="icon-btn" data-quit aria-label="Stop">${icon('close')}</button>${part === null ? h`<b class="grow">${label}</b>` : h`<div class="track" role="progressbar" aria-label="${label || 'Lesson progress'}" aria-valuenow="${Math.round(part * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${part * 100}%"></i></div>`}</header>`;
/** A sentence with its [verb] marked, or a gap where ___ stands. */
export const marked = (q) => q.split(/(\[[^\]]+\]|___)/).map((x) => (x === '___' ? h`<i class="gap"><span class="vh">gap</span></i>` : x[0] === '[' ? h`<mark>${x.slice(1, -1)}</mark>` : x));
/** An open ring: not done yet. */
export const RING = h`<i class="ring"></i>`;
/** The row of accented letters under a text box. */
export const accents = () => h`<div class="accents">${[...L().accents].map((c) => h`<button type="button" data-char="${c}" tabindex="-1">${c}</button>`)}</div>`;
export function typeChar(b) { const box = b.closest('.typebox') || document; const i = box.querySelector('input, textarea'); i.setRangeText(b.dataset.char, i.selectionStart, i.selectionEnd, 'end'); i.focus(); i.dispatchEvent(new Event('input', { bubbles: true })); }
export { $, $$ };
