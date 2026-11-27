let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function unlockAudioContext(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.01);
  } catch {
    // Ignore audio unlock errors
  }
}

export function playKitchenAlarmBurst(): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([250, 120, 250]);
    }
  } catch {
    // Ignore vibration errors
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const beeps = [
      { offset: 0, freq: 1046.5, dur: 0.14 },
      { offset: 0.2, freq: 1318.5, dur: 0.14 },
      { offset: 0.4, freq: 1567.98, dur: 0.22 },
    ];

    for (const b of beeps) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(b.freq, now + b.offset);

      gain.gain.setValueAtTime(0.001, now + b.offset);
      gain.gain.exponentialRampToValueAtTime(0.45, now + b.offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + b.offset + b.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + b.offset);
      osc.stop(now + b.offset + b.dur + 0.02);
    }
  } catch {
    // Audio playback blocked or unavailable
  }
}
