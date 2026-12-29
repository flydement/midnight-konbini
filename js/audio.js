// ============================================================================
// Pure Web Audio API Sound Engine (Chimes, Cash Register, Ambient + Lo-Fi Chords)
// ============================================================================

const RADIO_STATIONS = {
  rain_jazz: {
    label: '雨夜爵士',
    intervalMs: 4200,
    filterFreq: 860,
    wave: 'triangle',
    chords: [
      [130.81, 261.63, 329.63, 392.0, 493.88],
      [110.0, 220.0, 261.63, 329.63, 392.0],
      [146.83, 293.66, 349.23, 440.0, 523.25],
      [196.0, 246.94, 293.66, 349.23, 440.0]
    ]
  },
  midnight_lofi: {
    label: '凌晨微醺',
    intervalMs: 4800,
    filterFreq: 680,
    wave: 'sine',
    chords: [
      [174.61, 220.0, 261.63, 329.63, 392.0],
      [164.81, 246.94, 293.66, 392.0, 493.88],
      [146.83, 220.0, 261.63, 329.63, 440.0],
      [130.81, 196.0, 246.94, 293.66, 329.63]
    ]
  },
  dawn_citypop: {
    label: '清晨晴空',
    intervalMs: 3600,
    filterFreq: 1180,
    wave: 'triangle',
    chords: [
      [174.61, 261.63, 329.63, 440.0, 523.25],
      [196.0, 293.66, 392.0, 493.88, 587.33],
      [164.81, 246.94, 329.63, 392.0, 493.88],
      [110.0, 220.0, 293.66, 329.63, 440.0]
    ]
  }
};

class KonbiniAudio {
  constructor() {
    this.ctx = null;
    this.ambientEnabled = false;
    this.ambientNodes = null;
    this.chordTimer = null;
    this.stopTimer = null;
    this.pendingStopSources = [];
    this.noiseBuffers = {};
    this.chordIndex = 0;
    this.radioStation = 'rain_jazz';
    this.volumes = {
      rain: 0.55,
      fridge: 0.35,
      warm: 0.25,
      music: 0.0
    };
  }

  setRadioStation(stationId) {
    // Called on every ledger refresh: restarting an unchanged station would stack chords
    if (!RADIO_STATIONS[stationId] || stationId === this.radioStation) return;
    this.radioStation = stationId;
    this.chordIndex = 0;
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
      if (this.ambientEnabled) {
        this.playSoftChord();
        const interval = RADIO_STATIONS[this.radioStation].intervalMs;
        this.chordTimer = setInterval(() => this.playSoftChord(), interval);
      }
    }
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, startOffset, duration, type = 'sine', peakGain = 0.08) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Cozy konbini entrance door chime
  playDoorChime() {
    const notes = [
      { f: 739.99, t: 0.0, d: 0.24 },  // F#5
      { f: 587.33, t: 0.17, d: 0.24 }, // D5
      { f: 440.0, t: 0.34, d: 0.24 },  // A4
      { f: 587.33, t: 0.51, d: 0.26 }, // D5
      { f: 659.25, t: 0.68, d: 0.32 }, // E5
      { f: 880.0, t: 0.90, d: 0.55 }   // A5
    ];
    notes.forEach((n) => this.playTone(n.f, n.t, n.d, 'triangle', 0.07));
  }

  // Crisp barcode scanner beep
  playScanBeep() {
    this.playTone(1760, 0, 0.08, 'sine', 0.055);
  }

  // Warm cash register / coin chime
  playCashRegister() {
    this.playTone(1046.5, 0, 0.12, 'triangle', 0.06);
    this.playTone(1567.98, 0.09, 0.32, 'sine', 0.07);
  }

  // Soft thermal receipt printer feed ticks
  playPrinterSound() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    for (let i = 0; i < 6; i++) {
      this.playTone(180 + (i % 2) * 35, i * 0.055, 0.04, 'square', 0.015);
    }
  }

  // Warm bell ding when focus session completes
  playFocusComplete() {
    this.playTone(659.25, 0, 0.45, 'sine', 0.09);
    this.playTone(987.77, 0.16, 0.7, 'sine', 0.08);
    this.playTone(1318.51, 0.34, 0.9, 'triangle', 0.06);
  }

  // Konbini microwave gentle warm hum followed by crisp "Ding!"
  playMicrowaveCycle() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const hum = ctx.createOscillator();
    const humGain = ctx.createGain();
    hum.type = 'triangle';
    hum.frequency.setValueAtTime(125, now);
    humGain.gain.setValueAtTime(0.0001, now);
    humGain.gain.linearRampToValueAtTime(0.032, now + 0.1);
    humGain.gain.setValueAtTime(0.032, now + 0.95);
    humGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.08);
    hum.connect(humGain);
    humGain.connect(ctx.destination);
    hum.start(now);
    hum.stop(now + 1.1);

    // Classic konbini microwave bell "Ding!"
    this.playTone(2180, 1.12, 0.65, 'sine', 0.08);
    this.playTone(4360, 1.12, 0.32, 'sine', 0.025);
  }

  // Cute collar bell chime for Maneki-Neko lucky cat tap
  playLuckyCatChime() {
    this.playTone(1396.91, 0, 0.18, 'sine', 0.055);
    this.playTone(1760.0, 0.09, 0.32, 'triangle', 0.06);
  }

  // Crisp clinking ice cubes + gentle shake for cold drinks
  playIceClink() {
    const notes = [
      { f: 2480, t: 0.0, d: 0.09, g: 0.045 },
      { f: 3120, t: 0.07, d: 0.08, g: 0.04 },
      { f: 2790, t: 0.19, d: 0.1, g: 0.045 },
      { f: 3520, t: 0.28, d: 0.14, g: 0.038 },
      { f: 2960, t: 0.44, d: 0.18, g: 0.035 }
    ];
    notes.forEach((n) => this.playTone(n.f, n.t, n.d, 'sine', n.g));
  }

  // Soft warm chime when a street-corner random micro-event appears
  playEventChime() {
    this.playTone(523.25, 0.0, 0.28, 'triangle', 0.065);
    this.playTone(659.25, 0.12, 0.32, 'triangle', 0.065);
    this.playTone(783.99, 0.24, 0.48, 'sine', 0.07);
  }

  // Celebratory chime for newly unlocked achievements
  playAchievementChime() {
    const notes = [
      { f: 587.33, t: 0.0, d: 0.22 },
      { f: 739.99, t: 0.1, d: 0.24 },
      { f: 880.0, t: 0.2, d: 0.28 },
      { f: 1174.66, t: 0.32, d: 0.55 }
    ];
    notes.forEach((n) => this.playTone(n.f, n.t, n.d, 'triangle', 0.068));
  }

  // Sparkly chime for opening the daily lucky bag
  playLuckyBagChime() {
    this.playTone(880.0, 0.0, 0.16, 'sine', 0.06);
    this.playTone(1108.73, 0.08, 0.2, 'sine', 0.06);
    this.playTone(1318.51, 0.16, 0.36, 'triangle', 0.065);
  }

  // Warm sparkling 4-note chime for Midnight Craft Lab & Group Commissions
  playCraftChime() {
    const notes = [
      { f: 523.25, t: 0.0, d: 0.18, type: 'triangle', g: 0.06 },
      { f: 659.25, t: 0.08, d: 0.2, type: 'sine', g: 0.062 },
      { f: 783.99, t: 0.16, d: 0.24, type: 'sine', g: 0.065 },
      { f: 1046.5, t: 0.25, d: 0.48, type: 'triangle', g: 0.072 }
    ];
    notes.forEach((n) => this.playTone(n.f, n.t, n.d, n.type, n.g));
  }

  // Crisp kraft paper rustle + warm ribbon tie chime for Midnight Magic Bag
  playBagPackChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const buf = this.createNoiseBuffer(ctx, 'pink');
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1650, now);
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.3);

    this.playTone(739.99, 0.22, 0.16, 'triangle', 0.06);
    this.playTone(1108.73, 0.32, 0.34, 'sine', 0.068);
  }

  playSoftChord() {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (!this.ambientEnabled || !this.ctx || this.volumes.music <= 0.01) return;
    const station = RADIO_STATIONS[this.radioStation] || RADIO_STATIONS.rain_jazz;
    const chord = station.chords[this.chordIndex % station.chords.length];
    this.chordIndex++;
    const now = this.ctx.currentTime;
    const vol = this.volumes.music * 0.02;

    chord.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = i === 0 ? 'sine' : station.wave;
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      filter.type = 'lowpass';
      filter.frequency.value = station.filterFreq;

      const dur = station.intervalMs / 1000 - 0.3;
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(i === 0 ? vol * 1.15 : vol, now + i * 0.08 + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + dur + 0.1);
    });
  }

  createNoiseBuffer(ctx, type = 'pink') {
    if (this.noiseBuffers[type]) return this.noiseBuffers[type];
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let lastOut = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'brown') {
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.5;
      } else {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }
    }
    this.noiseBuffers[type] = buffer;
    return buffer;
  }

  startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.ambientNodes) return;
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (this.pendingStopSources.length > 0) {
      this.pendingStopSources.forEach((s) => {
        try {
          s.stop();
        } catch (_) {}
      });
      this.pendingStopSources = [];
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 0.6);
    masterGain.connect(ctx.destination);

    // 1. Window Rain
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = this.createNoiseBuffer(ctx, 'pink');
    rainSrc.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1150;
    rainFilter.Q.value = 0.6;
    const rainGain = ctx.createGain();
    rainGain.gain.value = this.volumes.rain * 0.22;
    rainSrc.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(masterGain);
    rainSrc.start();

    // 2. Fridge low cozy hum
    const fridgeOsc = ctx.createOscillator();
    fridgeOsc.type = 'sine';
    fridgeOsc.frequency.value = 108;
    const fridgeOsc2 = ctx.createOscillator();
    fridgeOsc2.type = 'triangle';
    fridgeOsc2.frequency.value = 162;
    const fridgeFilter = ctx.createBiquadFilter();
    fridgeFilter.type = 'lowpass';
    fridgeFilter.frequency.value = 220;
    const fridgeGain = ctx.createGain();
    fridgeGain.gain.value = this.volumes.fridge * 0.025;
    fridgeOsc.connect(fridgeFilter);
    fridgeOsc2.connect(fridgeFilter);
    fridgeFilter.connect(fridgeGain);
    fridgeGain.connect(masterGain);
    fridgeOsc.start();
    fridgeOsc2.start();

    // 3. Warm room brown noise
    const warmSrc = ctx.createBufferSource();
    warmSrc.buffer = this.createNoiseBuffer(ctx, 'brown');
    warmSrc.loop = true;
    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 340;
    const warmGain = ctx.createGain();
    warmGain.gain.value = this.volumes.warm * 0.09;
    warmSrc.connect(warmFilter);
    warmFilter.connect(warmGain);
    warmGain.connect(masterGain);
    warmSrc.start();

    this.ambientNodes = {
      masterGain,
      rainGain,
      fridgeGain,
      warmGain,
      sources: [rainSrc, fridgeOsc, fridgeOsc2, warmSrc]
    };

    // 4. Periodic soft Lo-Fi radio chords
    if (!this.chordTimer) {
      const interval = (RADIO_STATIONS[this.radioStation] || RADIO_STATIONS.rain_jazz).intervalMs;
      this.playSoftChord();
      this.chordTimer = setInterval(() => this.playSoftChord(), interval);
    }
  }

  stopAmbient() {
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (!this.ambientNodes || !this.ctx) return;
    const { masterGain, sources } = this.ambientNodes;
    const now = this.ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);

    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    this.pendingStopSources.push(...sources);
    this.stopTimer = setTimeout(() => {
      const toStop = this.pendingStopSources;
      this.pendingStopSources = [];
      this.stopTimer = null;
      toStop.forEach((s) => {
        try {
          s.stop();
        } catch (_) {}
      });
    }, 400);

    this.ambientNodes = null;
  }

  setAmbientEnabled(enabled) {
    this.ambientEnabled = enabled;
    if (enabled) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  setVolume(channel, value01) {
    this.volumes[channel] = Math.max(0, Math.min(1, value01));
    if (!this.ambientNodes || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (channel === 'rain') {
      this.ambientNodes.rainGain.gain.setTargetAtTime(this.volumes.rain * 0.22, now, 0.08);
    } else if (channel === 'fridge') {
      this.ambientNodes.fridgeGain.gain.setTargetAtTime(this.volumes.fridge * 0.025, now, 0.08);
    } else if (channel === 'warm') {
      this.ambientNodes.warmGain.gain.setTargetAtTime(this.volumes.warm * 0.09, now, 0.08);
    }
  }
}

export const audioEngine = new KonbiniAudio();
