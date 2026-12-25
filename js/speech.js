// Reading aloud, listening to you, and recording you, all with what the browser has built in.
let voices = [];
const synth = globalThis.speechSynthesis;
const load = () => { voices = synth?.getVoices() || []; };
load();
synth?.addEventListener?.('voiceschanged', load);

const code = (v) => v.lang.replace('_', '-');
function ranked(tag) {
  const list = (voices.length ? voices : synth?.getVoices() || []).filter((v) => code(v).startsWith(tag.slice(0, 2)));
  const score = (v) => (code(v) === tag ? 2 : 0) + (/natural|enhanced|premium|google/i.test(v.name) ? 1 : 0);
  return list.sort((a, b) => score(b) - score(a));
}
const best = (tag) => ranked(tag)[0];
export const canSpeak = (tag) => !!best(tag);
/** The accent a voice really has, such as es-US when there's no es-MX. */
export const voiceTag = (tag) => (best(tag) ? code(best(tag)) : null);

let current = null; // what's being read now, so that something new can cut in cleanly
let alive = null; // browsers can drop an utterance that nothing points to
export function hush() { const c = current; current = null; synth?.cancel(); c?.onEnd?.(false); }
const utter = (text, voice, slow, pitch = 1) => { const u = new SpeechSynthesisUtterance(text.replace(/[«»]/g, '')); u.voice = voice; u.lang = voice.lang; u.rate = slow ? 0.65 : 0.92; u.pitch = pitch; alive = u; return u; };
export function speak(text, tag, slow = false) {
  const v = best(tag); if (!v) return false; hush(); synth.speak(utter(text, v, slow)); return true;
}
export const sentences = (t) => (t.match(/[^.!?…]+[.!?…]+[»"”)]*\s*|[^.!?…]+$/g) || [t]).map((x) => x.trim()).filter(Boolean);
/**
 * Reads several lines, each { who, text }, with a different voice for each speaker. Chrome cuts off long speech after about 15 seconds, so it goes a sentence at a time.
 * onLine(i) is called as each line starts, and onEnd(finished) once. Returns a way to stop.
 */
export function sayAll(lines, { tag, slow = false, onLine, onEnd } = {}) {
  const all = ranked(tag); if (!all.length) { onEnd?.(false); return () => {}; } hush();
  const people = [...new Set(lines.map((l) => l.who))]; const near = all.filter((v) => code(v) === code(all[0])); const pool = near.length > 1 ? near : all;
  const cast = people.map((_, i) => ({ voice: pool[i % pool.length], pitch: people.length > 1 && pool.length < people.length ? [1.15, 0.8][i % 2] : 1 }));
  const queue = lines.flatMap((l, i) => sentences(l.text).map((t, k) => ({ t, i, first: !k, by: cast[people.indexOf(l.who)] }))); const me = { onEnd }; current = me;
  const next = (k) => {
    if (current !== me) return; const q = queue[k]; if (!q) { current = null; onEnd?.(true); return; }
    const u = utter(q.t, q.by.voice, slow, q.by.pitch); u.onend = () => setTimeout(next, queue[k + 1]?.i === q.i ? 120 : 380, k + 1); u.onerror = () => { if (current === me) { current = null; onEnd?.(false); } };
    if (q.first) onLine?.(q.i); synth.speak(u);
  };
  next(0); return () => { if (current === me) hush(); };
}

/* ---------- Listening to you ---------- */
const Rec = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
export const canListen = () => !!Rec;
/** Resolves with what the browser heard, as a list of guesses. */
export function listen(tag) {
  hush();
  return new Promise((resolve, reject) => {
    const r = new Rec();
    r.lang = tag; r.maxAlternatives = 4;
    let got = false;
    r.onresult = (e) => { got = true; resolve([...e.results[0]].map((x) => x.transcript)); };
    r.onerror = (e) => reject(new Error(e.error));
    r.onend = () => { if (!got) reject(new Error('no-speech')); };
    r.start();
  });
}
/** Listens until you stop it, passing on the text so far. The browser gives up at each pause, so it's started again until you're done. */
export function listenOn(tag, { onText, onError, onEnd }) {
  hush(); const r = new Rec(); let kept = ''; let now = ''; let done = false; const join = (...x) => x.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  r.lang = tag; r.interimResults = true; r.continuous = !/Android/i.test(navigator.userAgent); // On Android, "continuous" repeats every word.
  r.onresult = (e) => { now = [...e.results].map((x) => x[0].transcript).join(' '); onText?.(join(kept, now)); };
  r.onerror = (e) => { if (['no-speech', 'aborted'].includes(e.error)) return; done = true; onError?.(e.error); };
  r.onend = () => { kept = join(kept, now); now = ''; if (!done) { try { r.start(); return; } catch { /* it can't start again, so finish here */ } } onEnd?.(kept); };
  r.start(); return { stop() { done = true; r.stop(); } };
}
/** What to tell someone when recognition fails. */
export const whyNot = (error) => ({ network: 'Speech recognition needs the internet: the browser sends your voice to its maker to be written down.', 'not-allowed': 'The microphone is blocked. Allow it in your browser\'s site settings, then try again.', 'service-not-allowed': 'This browser won\'t let the page use speech recognition.', 'audio-capture': 'No microphone was found.', 'language-not-supported': 'This browser can\'t recognise Spanish.', 'no-speech': 'Nothing was heard. Try again, a little closer to the microphone.' }[error] || 'That didn\'t work. Try again.');

/* ---------- Recording you ---------- */
export const canRecord = () => !!(globalThis.MediaRecorder && navigator.mediaDevices?.getUserMedia);
/** Records until stop(), which resolves with a link to play it back. Nothing is saved or sent. */
export async function recordVoice() {
  hush(); const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const r = new MediaRecorder(stream); const bits = []; r.ondataavailable = (e) => { if (e.data.size) bits.push(e.data); };
  const done = new Promise((ok) => { r.onstop = () => { stream.getTracks().forEach((t) => t.stop()); ok(URL.createObjectURL(new Blob(bits, { type: r.mimeType }))); }; });
  r.start(); return { stop() { if (r.state !== 'inactive') r.stop(); return done; } };
}
