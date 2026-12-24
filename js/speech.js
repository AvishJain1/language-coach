// Saying phrases aloud and listening to you, with the browser's own voices.
let voices = [];
const synth = globalThis.speechSynthesis;
const load = () => { voices = synth?.getVoices() || []; };
load();
synth?.addEventListener?.('voiceschanged', load);

function best(tag) {
  const list = (voices.length ? voices : synth?.getVoices() || []).filter((v) => v.lang.replace('_', '-').startsWith(tag.slice(0, 2)));
  const score = (v) => (v.lang.replace('_', '-') === tag ? 2 : 0) + (/natural|enhanced|premium|google/i.test(v.name) ? 1 : 0);
  return list.sort((a, b) => score(b) - score(a))[0];
}
export const canSpeak = (tag) => !!best(tag);
export function speak(text, tag, slow = false) {
  const v = best(tag);
  if (!v) return false;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = v; u.lang = v.lang; u.rate = slow ? 0.65 : 0.92;
  synth.speak(u);
  return true;
}
const Rec = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
export const canListen = () => !!Rec;
/** Resolves with what the browser heard, as a list of guesses. */
export function listen(tag) {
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
