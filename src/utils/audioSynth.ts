/**
 * Subtle Ambient & Lo-Fi Chord Synthesizer using standard Web Audio API.
 * Provides actual soothing sound feedback during playback without depending on external MP3 files.
 */
class AudioSynthService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private intervalId: number | null = null;
  private isRunning: boolean = false;
  private currentChordIndex: number = 0;

  // Soothing Neo-Soul / Lo-Fi chord progression frequencies (Hz):
  // Chord 1: Dmaj9 (D3, A3, C#4, E4, F#4)
  // Chord 2: F#m7 (F#2, A3, C#4, E4)
  // Chord 3: Bm9 (B2, F#3, A3, C#4, D4)
  // Chord 4: Gmaj7 (G2, D3, F#3, B3, D4)
  private chords: number[][] = [
    [146.83, 220.00, 277.18, 329.63, 369.99],
    [92.50, 220.00, 277.18, 329.63],
    [123.47, 185.00, 220.00, 277.18, 293.66],
    [98.00, 146.83, 185.00, 246.94, 293.66],
  ];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master lowpass filter for warm, dreamy lo-fi texture
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(800, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(1.5, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  public setVolume(volume: number, isMuted: boolean) {
    if (!this.masterGain || !this.ctx) return;
    const targetGain = isMuted ? 0 : Math.max(0, Math.min(1, volume)) * 0.12;
    this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.05);
  }

  private playChord(chord: number[]) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;
    const duration = 2.4;

    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      // Mix between warm sine and triangle waves
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Subtle pitch drift for tape flutter effect
      const detuneAmount = (idx - 2) * 3 + Math.sin(now) * 2;
      osc.detune.setValueAtTime(detuneAmount, now);

      // Smooth envelope attack and release
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.04 / (chord.length * 0.4), now + 0.3);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(noteGain);
      noteGain.connect(this.filterNode);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  public start() {
    if (this.isRunning) return;
    try {
      this.initContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.isRunning = true;
      this.playChord(this.chords[this.currentChordIndex]);

      this.intervalId = window.setInterval(() => {
        if (!this.isRunning) return;
        this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;
        this.playChord(this.chords[this.currentChordIndex]);
      }, 2400);
    } catch {
      // Audio context might be restricted before user gesture
    }
  }

  public pause() {
    this.isRunning = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const audioSynth = new AudioSynthService();
