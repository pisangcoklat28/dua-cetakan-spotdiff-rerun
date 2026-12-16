// Suara WebAudio sintesis, tanpa berkas. Konteks dibuat pada gestur pertama.
let ctx = null;

export function ensureAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  if (!ctx) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function playEvent(event) {
  if (!ctx) return;
  if (event.type === 'find') {
    const base = 523 * Math.pow(1.059, Math.min(event.combo || 1, 10));
    tone(base, 0, 0.16, 'triangle');
    tone(base * 1.25, 0.07, 0.16, 'triangle');
    tone(base * 1.5, 0.14, 0.22, 'triangle');
  } else if (event.type === 'wrong') {
    tone(110, 0, 0.22, 'sine', 0.2);
    tone(82, 0.02, 0.26, 'sine', 0.16);
  } else if (event.type === 'hint') {
    tone(1318, 0, 0.3, 'sine', 0.06);
    tone(1760, 0.09, 0.34, 'sine', 0.05);
  } else if (event.type === 'orderDone') {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.26, 'triangle'));
  } else if (event.type === 'gameOver') {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, 'triangle'));
  } else if (event.type === 'tick') {
    tone(880, 0, 0.06, 'square', 0.03);
  }
}
