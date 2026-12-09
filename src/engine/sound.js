let audioCtx = null;

function getCtx() {
  if (!audioCtx && typeof window !== "undefined") {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

function tone(freq, duration = 0.09, type = "triangle", delay = 0, gainVal = 0.08) {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
  gain.gain.setValueAtTime(gainVal, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

export const SFX = {
  enabled: true,
  click() {
    if (!this.enabled) return;
    tone(520, 0.05, "sine", 0, 0.05);
  },
  hit() {
    if (!this.enabled) return;
    tone(320, 0.07, "square", 0, 0.06);
    tone(540, 0.09, "triangle", 0.05, 0.07);
  },
  win() {
    if (!this.enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      tone(f, 0.14, "triangle", idx * 0.08, 0.09);
    });
  },
  fail() {
    if (!this.enabled) return;
    tone(210, 0.14, "sawtooth", 0, 0.06);
    tone(160, 0.18, "sawtooth", 0.1, 0.05);
  },
};
