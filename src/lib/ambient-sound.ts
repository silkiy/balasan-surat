// Web Audio API based ambient sound generator & chord synthesizer
// Zero external network dependencies, works anywhere and offline seamlessly.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPianoPlaying: boolean = false;
  private isRainPlaying: boolean = false;
  private rainNode: AudioNode | null = null;
  private rainGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private pianoInterval: any = null;
  private volume: number = 0.5;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setMasterVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
    }
  }

  public getMasterVolume() {
    return this.volume;
  }

  // Play a single warm, intimate acoustic tone
  public playTone(freq: number, duration: number = 2.5, timeOffset: number = 0, type: OscillatorType = "sine") {
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const now = this.ctx.currentTime + timeOffset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Mellow acoustic filter
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + duration);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      // Add a subtle second harmonic for richer piano/music box timbre
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);
      gain2.gain.setValueAtTime(0.08, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.7);

      // ADSR Envelope for gentle attack & long romantic decay
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc2.connect(gain2);
      gain2.connect(this.masterGain);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + duration);
      osc2.stop(now + duration);
    } catch {
      // Ignore audio failure if unsupported
    }
  }

  // Romantic chord progressions (Cmaj9, Am9, Fmaj7, G6)
  private readonly chordProgressions = [
    [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9 (C4, E4, G4, B4, D5)
    [220.0, 261.63, 329.63, 392.0, 493.88],  // Am9 (A3, C4, E4, G4, B4)
    [174.61, 261.63, 329.63, 349.23, 440.0], // Fmaj7 (F3, C4, E4, F4, A4)
    [196.0, 246.94, 293.66, 392.0, 440.0],   // G6 (G3, B3, D4, G4, A4)
  ];

  public startPianoAmbient() {
    this.initContext();
    if (this.isPianoPlaying) return;
    this.isPianoPlaying = true;

    let step = 0;
    const playNextBar = () => {
      if (!this.isPianoPlaying) return;
      const chord = this.chordProgressions[step % this.chordProgressions.length];
      step++;

      // Arpeggiate chord gently
      chord.forEach((noteFreq, idx) => {
        const jitter = Math.random() * 0.05;
        this.playTone(noteFreq, 4.0, idx * 0.35 + jitter, "sine");
      });

      // Occasional sweet high bell accent
      if (Math.random() > 0.4) {
        const highNotes = [659.25, 783.99, 880.0, 987.77, 1046.5];
        const randomHigh = highNotes[Math.floor(Math.random() * highNotes.length)];
        this.playTone(randomHigh, 3.0, 1.8 + Math.random() * 0.5, "triangle");
      }
    };

    playNextBar();
    this.pianoInterval = setInterval(playNextBar, 3800);
  }

  public stopPianoAmbient() {
    this.isPianoPlaying = false;
    if (this.pianoInterval) {
      clearInterval(this.pianoInterval);
      this.pianoInterval = null;
    }
  }

  public isMusicPlaying(): boolean {
    return this.isPianoPlaying;
  }

  // Gentle Rain generator (Petrichor atmosphere)
  public startRainAmbient() {
    this.initContext();
    if (this.isRainPlaying || !this.ctx || !this.masterGain) return;
    this.isRainPlaying = true;

    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02; // Pink noise
      lastOut = data[i];
      data[i] *= 3.5;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);

    noise.start();
    this.rainNode = noise;
  }

  public stopRainAmbient() {
    this.isRainPlaying = false;
    if (this.rainNode) {
      try {
        (this.rainNode as AudioScheduledSourceNode).stop();
        this.rainNode.disconnect();
      } catch {}
      this.rainNode = null;
    }
  }

  public isRainActive(): boolean {
    return this.isRainPlaying;
  }

  // Sparkling sweet chime on button interaction
  public playChime() {
    this.initContext();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      this.playTone(freq, 1.2, idx * 0.08, "triangle");
    });
  }

  // Soft envelope open paper sound
  public playPaperSound() {
    this.initContext();
    this.playTone(329.63, 0.8, 0, "sine");
    this.playTone(523.25, 1.2, 0.1, "triangle");
    this.playTone(783.99, 1.8, 0.22, "sine");
  }
}

export const soundEngine = typeof window !== "undefined" ? new SoundEngine() : (null as any);
