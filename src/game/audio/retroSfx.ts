import { useAppStore } from '../../store/useAppStore';

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!useAppStore.getState().soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.04,
  delay = 0,
): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

/** Subtle footstep tick while walking in the bedroom. */
export function playStepSfx(): void {
  playTone(170, 0.035, 'triangle', 0.02);
}

/** Retro Pokémon-style dialogue blip. */
export function playDialogueSfx(): void {
  playTone(540, 0.055, 'square', 0.022);
  playTone(720, 0.06, 'square', 0.018, 0.04);
}

/** Ascending chime when powering on the PC. */
export function playPcBootSfx(): void {
  playTone(392, 0.09, 'triangle', 0.04, 0);
  playTone(523.25, 0.09, 'triangle', 0.04, 0.07);
  playTone(659.25, 0.14, 'triangle', 0.045, 0.14);
}

/** Descending chime when returning to the bedroom. */
export function playPcShutdownSfx(): void {
  playTone(523.25, 0.08, 'triangle', 0.035, 0);
  playTone(349.23, 0.12, 'triangle', 0.03, 0.07);
}

/** Pop sound for Shufflemon matches, pitched up with combo depth. */
export function playMatchSfx(combo = 1): void {
  const base = 440 * Math.pow(1.12, Math.min(combo - 1, 6));
  playTone(base, 0.08, 'sine', 0.045, 0);
  playTone(base * 1.25, 0.11, 'triangle', 0.04, 0.055);
}
