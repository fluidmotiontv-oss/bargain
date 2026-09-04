/**
 * Lotus Audio & Frequency Healing Synthesizer Engine
 * Pure Web Audio API implementation for 432Hz/528Hz calibration,
 * Solfeggio healing drones, binaural beat entrainment, and polyphonic Lotus Piano.
 */

let globalAudioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let masterAnalyser: AnalyserNode | null = null;

export function getAudioContext(): AudioContext {
  if (!globalAudioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    globalAudioCtx = new AudioContextClass();

    masterGain = globalAudioCtx.createGain();
    masterGain.gain.setValueAtTime(0.7, globalAudioCtx.currentTime);

    masterAnalyser = globalAudioCtx.createAnalyser();
    masterAnalyser.fftSize = 256;
    masterAnalyser.smoothingTimeConstant = 0.85;

    masterGain.connect(masterAnalyser);
    masterAnalyser.connect(globalAudioCtx.destination);
  }

  if (globalAudioCtx.state === 'suspended') {
    globalAudioCtx.resume().catch(() => {});
  }

  return globalAudioCtx;
}

export function getMasterAnalyser(): AnalyserNode | null {
  getAudioContext();
  return masterAnalyser;
}

export function setMasterVolume(vol: number) {
  if (masterGain && globalAudioCtx) {
    const clamped = Math.max(0, Math.min(1, vol));
    masterGain.gain.setTargetAtTime(clamped, globalAudioCtx.currentTime, 0.05);
  }
}

/**
 * Calculate frequency for any MIDI note given reference A4 pitch (e.g. 432Hz or 440Hz).
 * MIDI 69 is A4.
 */
export function getMidiFrequency(midiNote: number, a4Reference = 432): number {
  return a4Reference * Math.pow(2, (midiNote - 69) / 12);
}

/**
 * Play a resonant Lotus Piano note with rich acoustic chime/crystal overtones.
 */
export function playLotusNote(
  frequency: number,
  velocity = 0.8,
  duration = 2.4
): () => void {
  const ctx = getAudioContext();
  if (!masterGain) return () => {};

  const now = ctx.currentTime;

  // Voice Gain
  const voiceGain = ctx.createGain();
  voiceGain.gain.setValueAtTime(0.0001, now);
  // Fast gentle attack
  voiceGain.gain.exponentialRampToValueAtTime(velocity * 0.45, now + 0.015);
  // Warm natural piano/chime decay
  voiceGain.gain.exponentialRampToValueAtTime(velocity * 0.15, now + 0.6);
  voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  // Warm Low-pass Filter for acoustic softness
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(frequency * 5, 8000), now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(frequency * 1.5, 400), now + duration);

  // Oscillator 1: Fundamental Sine
  const oscFundamental = ctx.createOscillator();
  oscFundamental.type = 'sine';
  oscFundamental.frequency.setValueAtTime(frequency, now);

  // Oscillator 2: Warm Triangle (subtle harmonic depth)
  const oscWarm = ctx.createOscillator();
  oscWarm.type = 'triangle';
  oscWarm.frequency.setValueAtTime(frequency, now);
  const warmGain = ctx.createGain();
  warmGain.gain.setValueAtTime(0.25, now);

  // Oscillator 3: Lotus Crystal / Chime Overtone (3x harmonic for serene lotus timbre)
  const oscLotusChime = ctx.createOscillator();
  oscLotusChime.type = 'sine';
  oscLotusChime.frequency.setValueAtTime(frequency * 3.01, now);
  const chimeGain = ctx.createGain();
  chimeGain.gain.setValueAtTime(0.12, now);
  chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(duration * 0.5, 1.2));

  // Connect Nodes
  oscFundamental.connect(voiceGain);
  oscWarm.connect(warmGain).connect(voiceGain);
  oscLotusChime.connect(chimeGain).connect(voiceGain);

  voiceGain.connect(filter);
  filter.connect(masterGain);

  oscFundamental.start(now);
  oscWarm.start(now);
  oscLotusChime.start(now);

  const stopTime = now + duration + 0.05;
  oscFundamental.stop(stopTime);
  oscWarm.stop(stopTime);
  oscLotusChime.stop(stopTime);

  // Return manual release function
  return () => {
    try {
      const releaseNow = ctx.currentTime;
      voiceGain.gain.cancelScheduledValues(releaseNow);
      voiceGain.gain.setValueAtTime(voiceGain.gain.value, releaseNow);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, releaseNow + 0.15);
      setTimeout(() => {
        try {
          oscFundamental.stop();
          oscWarm.stop();
          oscLotusChime.stop();
        } catch {}
      }, 160);
    } catch {}
  };
}

/**
 * Continuous Solfeggio Healing Frequency Drone Synthesizer with Binaural Beats
 */
export interface HealingDroneState {
  baseFreq: number;
  binauralOffset: number; // e.g. 10Hz Alpha, 6Hz Theta, 40Hz Gamma
  waveform: 'sine' | 'triangle' | 'chime';
  volume: number;
}

export class HealingFrequencyEngine {
  private ctx: AudioContext | null = null;
  private oscLeft: OscillatorNode | null = null;
  private oscRight: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private pannerLeft: StereoPannerNode | null = null;
  private pannerRight: StereoPannerNode | null = null;
  private isRunning = false;

  start(state: HealingDroneState) {
    this.stop();
    this.ctx = getAudioContext();
    if (!masterGain) return;

    const now = this.ctx.currentTime;
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, now);
    this.droneGain.gain.exponentialRampToValueAtTime(Math.max(0.001, state.volume * 0.35), now + 1.2);

    // Left Ear (Base frequency)
    this.oscLeft = this.ctx.createOscillator();
    this.oscLeft.type = state.waveform === 'chime' ? 'sine' : state.waveform;
    this.oscLeft.frequency.setValueAtTime(state.baseFreq, now);

    // Right Ear (Base frequency + Binaural beat)
    this.oscRight = this.ctx.createOscillator();
    this.oscRight.type = state.waveform === 'chime' ? 'sine' : state.waveform;
    this.oscRight.frequency.setValueAtTime(state.baseFreq + state.binauralOffset, now);

    // Stereo Panning if supported
    if (this.ctx.createStereoPanner) {
      this.pannerLeft = this.ctx.createStereoPanner();
      this.pannerLeft.pan.setValueAtTime(-0.85, now);
      this.pannerRight = this.ctx.createStereoPanner();
      this.pannerRight.pan.setValueAtTime(0.85, now);

      this.oscLeft.connect(this.pannerLeft).connect(this.droneGain);
      this.oscRight.connect(this.pannerRight).connect(this.droneGain);
    } else {
      this.oscLeft.connect(this.droneGain);
      this.oscRight.connect(this.droneGain);
    }

    this.droneGain.connect(masterGain);

    this.oscLeft.start(now);
    this.oscRight.start(now);
    this.isRunning = true;
  }

  update(state: HealingDroneState) {
    if (!this.isRunning || !this.ctx || !this.oscLeft || !this.oscRight || !this.droneGain) return;
    const now = this.ctx.currentTime;

    this.oscLeft.frequency.setTargetAtTime(state.baseFreq, now, 0.2);
    this.oscRight.frequency.setTargetAtTime(state.baseFreq + state.binauralOffset, now, 0.2);
    this.droneGain.gain.setTargetAtTime(Math.max(0.0001, state.volume * 0.35), now, 0.1);
  }

  stop() {
    if (!this.isRunning || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      if (this.droneGain) {
        this.droneGain.gain.setTargetAtTime(0.0001, now, 0.2);
      }
      setTimeout(() => {
        try {
          this.oscLeft?.stop();
          this.oscRight?.stop();
          this.oscLeft?.disconnect();
          this.oscRight?.disconnect();
          this.droneGain?.disconnect();
        } catch {}
        this.oscLeft = null;
        this.oscRight = null;
        this.droneGain = null;
        this.isRunning = false;
      }, 250);
    } catch {
      this.isRunning = false;
    }
  }

  isActive() {
    return this.isRunning;
  }
}

export const healingEngine = new HealingFrequencyEngine();

/**
 * Fidget Spinner Bearing Audio Synthesizer
 * Produces realistic ceramic / steel ball bearing whirring and clicks based on RPM.
 */
export class SpinnerAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private noiseGain: GainNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private humOsc: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private isRunning = false;

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    // Pinkish smooth noise
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
    }
    return buffer;
  }

  start() {
    if (this.isRunning) return;
    this.ctx = getAudioContext();
    if (!masterGain) return;

    const now = this.ctx.currentTime;

    // 1. Noise Generator for bearing friction
    const noiseBuffer = this.createNoiseBuffer(this.ctx);
    this.noiseNode = this.ctx.createBufferSource();
    this.noiseNode.buffer = noiseBuffer;
    this.noiseNode.loop = true;

    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'bandpass';
    this.noiseFilter.frequency.setValueAtTime(300, now);
    this.noiseFilter.Q.setValueAtTime(2.5, now);

    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.setValueAtTime(0.0001, now);

    this.noiseNode.connect(this.noiseFilter);
    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(masterGain);

    // 2. Low Hum Oscillator for mechanical centrifugal spin
    this.humOsc = this.ctx.createOscillator();
    this.humOsc.type = 'sine';
    this.humOsc.frequency.setValueAtTime(45, now);

    this.humGain = this.ctx.createGain();
    this.humGain.gain.setValueAtTime(0.0001, now);

    this.humOsc.connect(this.humGain);
    this.humGain.connect(masterGain);

    this.noiseNode.start(now);
    this.humOsc.start(now);
    this.isRunning = true;
  }

  updateRPM(rpm: number, volume = 0.7) {
    if (!this.isRunning || !this.ctx || !this.noiseFilter || !this.noiseGain || !this.humOsc || !this.humGain) return;

    const now = this.ctx.currentTime;
    const normalizedSpeed = Math.min(Math.abs(rpm) / 1200, 1.0);

    if (normalizedSpeed < 0.01) {
      this.noiseGain.gain.setTargetAtTime(0.0001, now, 0.1);
      this.humGain.gain.setTargetAtTime(0.0001, now, 0.1);
      return;
    }

    // Dynamic filter tracking RPM (higher RPM = brighter, faster whir)
    const targetFreq = 200 + normalizedSpeed * 2400;
    this.noiseFilter.frequency.setTargetAtTime(targetFreq, now, 0.05);

    // Dynamic gain based on RPM
    const targetGain = Math.min(0.25, normalizedSpeed * 0.22 * volume);
    this.noiseGain.gain.setTargetAtTime(targetGain, now, 0.05);

    // Low rotational hum pitch
    const humFreq = 30 + normalizedSpeed * 120;
    this.humOsc.frequency.setTargetAtTime(humFreq, now, 0.05);
    this.humGain.gain.setTargetAtTime(targetGain * 0.4, now, 0.05);
  }

  playFlickClick(speedRatio = 1.0) {
    try {
      const ctx = getAudioContext();
      if (!masterGain) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800 * speedRatio, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.04);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch {}
  }

  stop() {
    if (!this.isRunning || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      this.noiseGain?.gain.setTargetAtTime(0.0001, now, 0.05);
      this.humGain?.gain.setTargetAtTime(0.0001, now, 0.05);
      setTimeout(() => {
        try {
          this.noiseNode?.stop();
          this.humOsc?.stop();
          this.noiseNode?.disconnect();
          this.humOsc?.disconnect();
          this.noiseFilter?.disconnect();
          this.noiseGain?.disconnect();
          this.humGain?.disconnect();
        } catch {}
        this.noiseNode = null;
        this.humOsc = null;
        this.noiseFilter = null;
        this.noiseGain = null;
        this.humGain = null;
        this.isRunning = false;
      }, 100);
    } catch {
      this.isRunning = false;
    }
  }

  active() {
    return this.isRunning;
  }
}

export const spinnerAudio = new SpinnerAudioEngine();

