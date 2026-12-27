// =========================================================================
// 1. AUDIO ENGINE (Web Audio API procedural SFX)
// =========================================================================
const AudioEngine = {
  ctx: null,
  muted: false,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  },
  tone(freq, dur, type = 'sine', vol = 0.12, endFreq = null) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  },
  jump() { this.tone(320, 0.12, 'triangle', 0.14, 620); },
  flap() { this.tone(180, 0.08, 'sine', 0.09, 290); },
  millet() {
    this.tone(740, 0.08, 'sine', 0.11, 980);
    setTimeout(() => this.tone(1046, 0.12, 'sine', 0.11, 1320), 55);
  },
  stomp() {
    this.tone(240, 0.14, 'square', 0.1, 90);
    setTimeout(() => this.tone(480, 0.1, 'triangle', 0.1, 720), 60);
  },
  bossSplit() {
    this.tone(180, 0.22, 'sawtooth', 0.12, 65);
    setTimeout(() => this.tone(340, 0.12, 'triangle', 0.11, 520), 60);
    setTimeout(() => this.tone(460, 0.12, 'triangle', 0.1, 680), 120);
  },
  thud() { this.tone(110, 0.18, 'sawtooth', 0.14, 52); },
  frameCreak() { this.tone(195, 0.06, 'triangle', 0.08, 128); },
  frameSnap() {
    this.tone(360, 0.06, 'square', 0.08, 150);
    setTimeout(() => this.tone(215, 0.14, 'triangle', 0.09, 95), 40);
  },
  hurt() {
    this.tone(280, 0.22, 'sawtooth', 0.14, 110);
  },
  bell() {
    this.tone(1568, 0.45, 'sine', 0.14, 1550);
    this.tone(3136, 0.35, 'triangle', 0.06, 3100);
    setTimeout(() => {
      this.tone(2093, 0.5, 'sine', 0.12, 2070);
      this.tone(4186, 0.3, 'triangle', 0.05, 4150);
    }, 160);
    setTimeout(() => {
      this.tone(1568, 0.55, 'sine', 0.11, 1560);
    }, 340);
  },
  win() {
    this.bell();
    [523, 659, 784, 1046].forEach((n, i) => {
      setTimeout(() => this.tone(n, 0.22, 'triangle', 0.14), i * 110);
    });
  },
  splash() {
    this.tone(240, 0.11, 'sine', 0.13, 520);
    setTimeout(() => this.tone(420, 0.09, 'triangle', 0.1, 210), 45);
    setTimeout(() => this.tone(680, 0.08, 'sine', 0.08, 920), 90);
  },
  potCrash() {
    this.tone(180, 0.12, 'sawtooth', 0.13, 72);
    setTimeout(() => this.tone(420, 0.07, 'square', 0.08, 190), 30);
    setTimeout(() => this.tone(140, 0.16, 'triangle', 0.11, 58), 65);
  },
  keyAppear() {
    [587, 740, 880, 1175].forEach((n, i) => {
      setTimeout(() => this.tone(n, 0.18, 'triangle', 0.13, n * 1.04), i * 75);
    });
  },
  keyCollect() {
    [659, 784, 988, 1319, 1568].forEach((n, i) => {
      setTimeout(() => this.tone(n, 0.24, 'sine', 0.14), i * 85);
    });
  }
};
