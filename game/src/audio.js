// Small synthesized sounds, made with WebAudio and nothing else: no sound
// files, no network. The context is created on the first click or key, so
// the browser never autoplays anything.
let ctx = null;

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, start, length, type, gain) {
  const ac = audio();
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  amp.gain.setValueAtTime(0.0001, ac.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(gain, ac.currentTime + start + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + length + 0.05);
}

// A plain look at something: one soft blip.
export function playBlip() {
  try { tone(660, 0, 0.09, 'sine', 0.08); } catch { /* no audio, no game */ }
}

// The brass key, taken: three bright notes, rising.
export function playJingle() {
  try {
    tone(880, 0, 0.1, 'triangle', 0.12);
    tone(1174, 0.09, 0.1, 'triangle', 0.12);
    tone(1568, 0.18, 0.16, 'triangle', 0.12);
  } catch { /* no audio, no game */ }
}

// The cabinet lock, turning: a low wooden knock and a click.
export function playClunk() {
  try {
    tone(180, 0, 0.12, 'square', 0.1);
    tone(520, 0.12, 0.08, 'sine', 0.1);
  } catch { /* no audio, no game */ }
}

// The lantern, hung and lit: a warm chime.
export function playChime() {
  try {
    tone(1046, 0, 0.35, 'sine', 0.12);
    tone(1568, 0.05, 0.4, 'sine', 0.08);
  } catch { /* no audio, no game */ }
}

// The ending: a short rising arpeggio, then a held chord.
export function playWin() {
  try {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.12, 0.22, 'triangle', 0.12));
    tone(1318, 0.5, 0.7, 'sine', 0.1);
    tone(1046, 0.5, 0.7, 'sine', 0.07);
  } catch { /* no audio, no game */ }
}

// Play the sound a hotspot use returned, unless the player muted the game.
export function playSound(name, muted) {
  if (muted) return;
  if (name === 'jingle') playJingle();
  else if (name === 'clunk') playClunk();
  else if (name === 'chime') playChime();
  else if (name === 'win') { playChime(); playWin(); }
  else playBlip();
}
