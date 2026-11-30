// Generates assets/audio/shubh-vivah.wav — an ORIGINAL, copyright-free devotional
// wedding loop: tanpura drone + shehnai-style melody in Raag Bhupali + temple bells
// + soft manjira, with a simple hall reverb. Pure Node, no dependencies.
//
//   npm run music
//
// Tweak SA (pitch), BEAT (tempo) or MELODY below and run it again.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SR = 24000;            // sample rate (Hz) — keeps the file small
const SA = 277.18;           // Sa (tonic) ≈ C#4, a common shehnai pitch
const BEAT = 0.8;            // seconds per beat (slow and soothing)
const TAIL = 6;              // reverb/decay tail folded back for a seamless loop

// Raag Bhupali: Sa Re Ga Pa Dha (just intonation)
const RATIO = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, D: 5 / 3 };
const freq = (n) => {
  const base = RATIO[n[0]] * SA;
  if (n.endsWith('^')) return base * 2;
  if (n.endsWith('_')) return base / 2;
  return base;
};

// [note, beats] — '-' is a rest. Classic Bhupali movements (G R S D, / G P D S').
const MELODY = [
  ['D_', 1], ['S', 2], ['R', 1], ['G', 3], ['R', 1], ['S', 1], ['D_', 1], ['S', 4], ['-', 2],
  ['G', 1], ['P', 1], ['D', 2], ['P', 1], ['G', 1], ['P', 2], ['G', 1], ['R', 1], ['G', 2], ['-', 1], ['R', 1], ['S', 2],
  ['G', 1], ['P', 1], ['D', 1], ['S^', 3], ['R^', 1], ['S^', 1], ['D', 2], ['P', 1], ['D', 1], ['S^', 2], ['-', 2],
  ['S^', 1], ['D', 1], ['P', 2], ['G', 1], ['P', 1], ['G', 1], ['R', 1], ['S', 2], ['R', 1], ['G', 1], ['R', 1], ['S', 1], ['D_', 1], ['S', 4], ['-', 2],
];

let beats = MELODY.reduce((a, [, b]) => a + b, 0);
beats = Math.ceil(beats / 4) * 4;
const LOOP = beats * BEAT;
const N = Math.floor((LOOP + TAIL) * SR);
const L = Math.floor(LOOP * SR);
const mix = new Float32Array(N);

// ---------- Tanpura: Pa_ Sa Sa Sa__ plucks, one per beat ----------
const tanpuraStrings = [SA * 3 / 4, SA, SA, SA / 2]; // mandra Pa, Sa, Sa, kharaj Sa
function pluck(t0, f, gain) {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(4.5 * SR);
  for (let n = 1; n <= 16; n++) {
    const fn = f * n;
    if (fn > SR * 0.45) break;
    const a = gain / Math.pow(n, 0.8);
    const dec = 0.45 + 0.06 * n;
    const shimmerF = 0.25 + 0.07 * n;
    for (let i = 0; i < len && start + i < N; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.012) * Math.exp(-t * dec);
      const jawari = 0.55 + 0.45 * Math.sin(2 * Math.PI * shimmerF * t + n);
      mix[start + i] += a * env * jawari * Math.sin(2 * Math.PI * fn * t + n * 0.7);
    }
  }
}
for (let b = 0; b < beats; b++) pluck(b * BEAT, tanpuraStrings[b % 4] / 2, 0.11);

// ---------- Shehnai-style reed melody with meend (glides) & vibrato ----------
{
  const H = [1, 0.9, 0.75, 0.6, 0.5, 0.42, 0.33, 0.25, 0.18, 0.12, 0.08, 0.05];
  // build a per-sample target-frequency and target-amplitude track
  const tgtF = new Float32Array(L);
  const tgtA = new Float32Array(L);
  let pos = 0;
  let lastF = SA;
  MELODY.forEach(([n, b], idx) => {
    const s = Math.floor(pos * BEAT * SR);
    const e = Math.floor((pos + b) * BEAT * SR);
    const next = MELODY[idx + 1];
    const f = n === '-' ? lastF : freq(n);
    if (n !== '-') lastF = f;
    for (let i = s; i < e && i < L; i++) {
      tgtF[i] = f;
      const t = (i - s) / SR;
      const dur = (e - s) / SR;
      let a = n === '-' ? 0 : 1;
      if (a) {
        a *= 0.85 + 0.15 * Math.sin(Math.PI * Math.min(1, t / dur)); // gentle swell
        const endsPhrase = !next || next[0] === '-';
        if (endsPhrase && dur - t < 0.35) a *= Math.max(0, (dur - t) / 0.35);
        if (t < 0.04) a *= 0.8 + 0.2 * (t / 0.04); // light tonguing between notes
      }
      tgtA[i] = a;
    }
    pos += b;
  });
  let f = SA, amp = 0;
  const phases = new Float64Array(H.length);
  let lp = 0;
  const glide = 1 - Math.exp(-1 / (0.07 * SR));   // meend speed
  const attack = 1 - Math.exp(-1 / (0.06 * SR));
  const lpK = 1 - Math.exp(-2 * Math.PI * 2800 / SR); // soften the reed
  for (let i = 0; i < L; i++) {
    f += (tgtF[i] - f) * glide;
    amp += (tgtA[i] - amp) * attack;
    const t = i / SR;
    const vib = 1 + 0.006 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, amp * 1.2);
    let s = 0;
    for (let h = 0; h < H.length; h++) {
      const fh = f * vib * (h + 1);
      if (fh > SR * 0.45) break;
      phases[h] += 2 * Math.PI * fh / SR;
      s += H[h] * Math.sin(phases[h]);
    }
    s += (Math.random() * 2 - 1) * 0.04; // breath
    lp += (s - lp) * lpK;
    mix[i] += lp * amp * 0.09;
  }
}

// ---------- Temple bells & manjira ----------
function bell(t0, f, gain, decay = 0.9) {
  const partials = [[1, 1], [2.0, 0.6], [2.76, 0.45], [5.4, 0.25], [8.93, 0.12]];
  const start = Math.floor(t0 * SR);
  const len = Math.floor(6 * SR);
  for (const [r, a] of partials) {
    const fr = f * r;
    if (fr > SR * 0.45) continue;
    for (let i = 0; i < len && start + i < N; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * decay * (0.6 + r * 0.25));
      mix[start + i] += gain * a * env * Math.sin(2 * Math.PI * fr * t) * (1 + 0.15 * Math.sin(2 * Math.PI * 3 * t));
    }
  }
}
bell(0, SA * 2, 0.18, 0.55);
bell(beats / 2 * BEAT, SA * 3, 0.10, 0.6);
for (let b = 2; b < beats; b += 4) bell(b * BEAT, 2637, 0.025, 3.2); // manjira tings

// ---------- Schroeder reverb ----------
function reverb(x) {
  const scale = SR / 44100;
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(Math.floor(d * scale)), i: 0, z: 0 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(Math.floor(d * scale)), i: 0 }));
  const out = new Float32Array(x.length);
  for (let n = 0; n < x.length; n++) {
    let s = 0;
    for (const c of combs) {
      const y = c.buf[c.i];
      c.z = y * 0.7 + c.z * 0.3;          // damping
      c.buf[c.i] = x[n] + c.z * 0.82;
      c.i = (c.i + 1) % c.buf.length;
      s += y;
    }
    s *= 0.25;
    for (const a of aps) {
      const y = a.buf[a.i];
      const v = s + y * 0.5;
      a.buf[a.i] = v;
      a.i = (a.i + 1) % a.buf.length;
      s = y - v * 0.5;
    }
    out[n] = x[n] * 0.78 + s * 0.35;
  }
  return out;
}
const wet = reverb(mix);

// fold the tail back onto the start so the loop is seamless
const loop = wet.slice(0, L);
for (let i = 0; i < N - L; i++) loop[i] += wet[L + i];

let peak = 0;
for (const v of loop) peak = Math.max(peak, Math.abs(v));
const g = 0.8 / peak;

// ---------- write 16-bit PCM WAV ----------
const data = Buffer.alloc(L * 2);
for (let i = 0; i < L; i++) data.writeInt16LE(Math.max(-1, Math.min(1, loop[i] * g)) * 32767 | 0, i * 2);
const hdr = Buffer.alloc(44);
hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + data.length, 4); hdr.write('WAVE', 8);
hdr.write('fmt ', 12); hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22);
hdr.writeUInt32LE(SR, 24); hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34);
hdr.write('data', 36); hdr.writeUInt32LE(data.length, 40);

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../assets/audio/shubh-vivah.wav');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.concat([hdr, data]));
console.log(`Wrote ${out} — ${LOOP.toFixed(1)}s loop, ${(data.length / 1e6).toFixed(1)} MB`);
