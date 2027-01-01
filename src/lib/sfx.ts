/**
 * Short answer sounds, synthesised with the Web Audio API (no audio files, no licences).
 * On platforms without Web Audio (native builds for now) this does nothing.
 */
let ctx: AudioContext | null = null;
let muted = false;

export const setSfxMuted = (m: boolean) => {
  muted = m;
};

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext })
    .AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(c: AudioContext, freq: number, start: number, dur: number, type: OscillatorType, vol: number, slideTo?: number) {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

/** Bright rising chime: C6, E6, G6. */
export function playCorrect() {
  const c = !muted && audio();
  if (!c) return;
  const t0 = c.currentTime;
  tone(c, 1046.5, t0, 0.12, 'sine', 0.25);
  tone(c, 1318.5, t0 + 0.08, 0.12, 'sine', 0.25);
  tone(c, 1568, t0 + 0.16, 0.28, 'triangle', 0.22);
}

/** Soft low "bonk": two falling notes. */
export function playWrong() {
  const c = !muted && audio();
  if (!c) return;
  const t0 = c.currentTime;
  tone(c, 311, t0, 0.16, 'square', 0.08, 277);
  tone(c, 233, t0 + 0.14, 0.3, 'square', 0.08, 196);
}
