// A soft music-box "Twinkle Twinkle Little Star", synthesized in the browser (no audio file).
// Only ever started from a guest's tap — never autoplays.

const N: Record<string, number> = {
  C3: 130.81, F3: 174.61, G3: 196.0,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
};
const BEAT = 0.5;

const A: [string, number][] = [["C5",1],["C5",1],["G5",1],["G5",1],["A5",1],["A5",1],["G5",2],["F5",1],["F5",1],["E5",1],["E5",1],["D5",1],["D5",1],["C5",2]];
const B: [string, number][] = [["G5",1],["G5",1],["F5",1],["F5",1],["E5",1],["E5",1],["D5",2]];
const MELODY = [...A, ...B, ...B, ...A];
// Bass note every 2 beats
const BASS_A = ["C3","C3","F3","C3","F3","C3","G3","C3"];
const BASS_B = ["C3","F3","C3","G3"];
const BASS = [...BASS_A, ...BASS_B, ...BASS_B, ...BASS_A];
const SONG_BEATS = MELODY.reduce((n, [, b]) => n + b, 0);

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let playing = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function pluck(out: AudioNode, freq: number, t: number, peak: number, decay: number, partials: number[][]) {
  if (!ctx) return;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  g.connect(out);
  for (const [mult, amp] of partials) {
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq * mult;
    og.gain.value = amp;
    o.connect(og).connect(g);
    o.start(t);
    o.stop(t + decay + 0.05);
  }
}

function schedule(start: number) {
  if (!ctx || !master) return;
  const out = master;
  let t = start;
  for (const [note, beats] of MELODY) {
    pluck(out, N[note], t, 0.22, 1.8, [[1, 1], [2, 0.3], [3.01, 0.08], [4.2, 0.04]]);
    t += beats * BEAT;
  }
  BASS.forEach((note, i) => pluck(out, N[note], start + i * 2 * BEAT, 0.09, 1.4, [[1, 1], [2, 0.2]]));
  const next = start + SONG_BEATS * BEAT + BEAT * 2;
  timer = setTimeout(() => schedule(next), Math.max(0, (next - ctx.currentTime - 0.6) * 1000));
}

export const lullaby = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  isPlaying: () => playing,
  play() {
    if (playing || typeof window === "undefined") return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    ctx ??= new Ctor();
    void ctx.resume();
    master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 0.6);
    // Gentle echo for a dreamy nursery feel
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.24;
    const fb = ctx.createGain();
    fb.gain.value = 0.28;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    master.connect(ctx.destination);
    master.connect(delay);
    delay.connect(fb).connect(delay);
    delay.connect(wet).connect(ctx.destination);
    const m = master;
    m.addEventListener?.("ended", () => undefined);
    (m as GainNode & { _fx?: AudioNode[] })._fx = [delay, fb, wet];
    schedule(ctx.currentTime + 0.15);
    playing = true;
    emit();
  },
  stop() {
    if (!playing || !ctx || !master) return;
    if (timer) clearTimeout(timer);
    timer = null;
    const m = master as GainNode & { _fx?: AudioNode[] };
    m.gain.cancelScheduledValues(ctx.currentTime);
    m.gain.setValueAtTime(m.gain.value, ctx.currentTime);
    m.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    setTimeout(() => {
      m.disconnect();
      m._fx?.forEach((n) => n.disconnect());
    }, 600);
    master = null;
    playing = false;
    emit();
  },
  toggle() {
    if (playing) lullaby.stop();
    else lullaby.play();
  },
};
