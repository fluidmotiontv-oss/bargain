import { useState, useEffect, useRef, useId } from 'react';
import {
  playLotusNote,
  getMidiFrequency,
  healingEngine,
  getMasterAnalyser,
  setMasterVolume,
  HealingDroneState,
} from '../utils/lotusAudio';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Square,
  Radio,
  Music,
  Sliders,
  Maximize2,
  Minimize2,
  Waves,
  Zap,
  RotateCcw,
  Check,
  Info,
  Disc,
  RotateCw,
  ExternalLink,
  Download,
  Copy,
  Code,
} from 'lucide-react';
import FidgetSpinner from './FidgetSpinner';

interface SolfeggioFrequency {
  hz: number;
  name: string;
  chakra: string;
  attribute: string;
  color: string;
}

const SOLFEGGIO_FREQUENCIES: SolfeggioFrequency[] = [
  { hz: 174, name: 'Foundation', chakra: 'Root Earth', attribute: 'Natural Anesthetic & Deep Physical Grounding', color: '#c2410c' },
  { hz: 285, name: 'Cognitive Reset', chakra: 'Vital Force', attribute: 'Cellular Blueprint & Accelerated Regeneration', color: '#b45309' },
  { hz: 396, name: 'Liberation', chakra: 'Root', attribute: 'Dissolving Fear, Guilt & Subconscious Paralysis', color: '#e11d48' },
  { hz: 417, name: 'Transmutation', chakra: 'Sacral', attribute: 'Undoing Stagnant Loops & Facilitating Change', color: '#ea580c' },
  { hz: 432, name: 'Sovereign Earth', chakra: 'Heart Core', attribute: 'Natural Cosmic Harmonic & Golden Ratio Flow', color: '#F27D26' },
  { hz: 528, name: 'Transformation', chakra: 'Solar Plexus', attribute: 'Cognitive Clarity, DNA Harmony & Miracles', color: '#eab308' },
  { hz: 639, name: 'Harmonic Bridge', chakra: 'Heart Higher', attribute: 'Relationship Resonance & Deep Interconnection', color: '#16a34a' },
  { hz: 741, name: 'Awakened Voice', chakra: 'Throat', attribute: 'Intuitive Problem Solving & Sovereign Truth', color: '#0284c7' },
  { hz: 852, name: 'Spiritual Order', chakra: 'Third Eye', attribute: 'Dissolving Matrix Fatigue & Restoring Intuition', color: '#6366f1' },
  { hz: 963, name: 'Crown Transcendence', chakra: 'Crown', attribute: 'Pineal Awakening & Sovereign Superconscious Flow', color: '#a855f7' },
];

const BINAURAL_MODES = [
  { name: 'Pure Harmonic (0 Hz)', offset: 0, desc: 'Pure single tone without beat' },
  { name: 'Delta (2.0 Hz)', offset: 2.0, desc: 'Deep cellular restoration & release' },
  { name: 'Theta (6.0 Hz)', offset: 6.0, desc: 'Hypnagogic insight & subconscious flow' },
  { name: 'Alpha (10.0 Hz)', offset: 10.0, desc: 'Calm laser focus during D9 deep work' },
  { name: 'Gamma (40.0 Hz)', offset: 40.0, desc: 'High cognitive torque & synaptogenesis' },
];

// Piano key definitions
interface PianoKey {
  note: string;
  octave: number;
  midi: number;
  isSharp: boolean;
  hotkey?: string;
  solfeggioHz?: number;
  chakra?: string;
}

const PIANO_KEYS_NATURAL: PianoKey[] = [
  { note: 'C', octave: 4, midi: 60, isSharp: false, hotkey: 'A' },
  { note: 'C#', octave: 4, midi: 61, isSharp: true, hotkey: 'W' },
  { note: 'D', octave: 4, midi: 62, isSharp: false, hotkey: 'S' },
  { note: 'D#', octave: 4, midi: 63, isSharp: true, hotkey: 'E' },
  { note: 'E', octave: 4, midi: 64, isSharp: false, hotkey: 'D' },
  { note: 'F', octave: 4, midi: 65, isSharp: false, hotkey: 'F' },
  { note: 'F#', octave: 4, midi: 66, isSharp: true, hotkey: 'T' },
  { note: 'G', octave: 4, midi: 67, isSharp: false, hotkey: 'G' },
  { note: 'G#', octave: 4, midi: 68, isSharp: true, hotkey: 'Y' },
  { note: 'A', octave: 4, midi: 69, isSharp: false, hotkey: 'H' },
  { note: 'A#', octave: 4, midi: 70, isSharp: true, hotkey: 'U' },
  { note: 'B', octave: 4, midi: 71, isSharp: false, hotkey: 'J' },
  { note: 'C', octave: 5, midi: 72, isSharp: false, hotkey: 'K' },
  { note: 'C#', octave: 5, midi: 73, isSharp: true, hotkey: 'O' },
  { note: 'D', octave: 5, midi: 74, isSharp: false, hotkey: 'L' },
  { note: 'D#', octave: 5, midi: 75, isSharp: true, hotkey: 'P' },
  { note: 'E', octave: 5, midi: 76, isSharp: false, hotkey: ';' },
];

const ZEN_PENTATONIC_KEYS: PianoKey[] = [
  { note: 'C', octave: 4, midi: 60, isSharp: false, hotkey: '1' },
  { note: 'D', octave: 4, midi: 62, isSharp: false, hotkey: '2' },
  { note: 'E', octave: 4, midi: 64, isSharp: false, hotkey: '3' },
  { note: 'G', octave: 4, midi: 67, isSharp: false, hotkey: '4' },
  { note: 'A', octave: 4, midi: 69, isSharp: false, hotkey: '5' },
  { note: 'C', octave: 5, midi: 72, isSharp: false, hotkey: '6' },
  { note: 'D', octave: 5, midi: 74, isSharp: false, hotkey: '7' },
  { note: 'E', octave: 5, midi: 76, isSharp: false, hotkey: '8' },
  { note: 'G', octave: 5, midi: 79, isSharp: false, hotkey: '9' },
  { note: 'A', octave: 5, midi: 81, isSharp: false, hotkey: '0' },
];

const SOLFEGGIO_KEYBOARD_KEYS: PianoKey[] = [
  { note: 'UT', octave: 1, midi: 48, isSharp: false, hotkey: '1', solfeggioHz: 174, chakra: 'Earth Root' },
  { note: 'RE', octave: 1, midi: 50, isSharp: false, hotkey: '2', solfeggioHz: 285, chakra: 'Vital Reset' },
  { note: 'MI', octave: 1, midi: 52, isSharp: false, hotkey: '3', solfeggioHz: 396, chakra: 'Fear Release' },
  { note: 'FA', octave: 1, midi: 53, isSharp: false, hotkey: '4', solfeggioHz: 417, chakra: 'Transmutation' },
  { note: 'SOV', octave: 1, midi: 54, isSharp: false, hotkey: '5', solfeggioHz: 432, chakra: 'Natural Cosmic' },
  { note: 'SOL', octave: 1, midi: 55, isSharp: false, hotkey: '6', solfeggioHz: 528, chakra: 'Transformation' },
  { note: 'LA', octave: 1, midi: 57, isSharp: false, hotkey: '7', solfeggioHz: 639, chakra: 'Heart Bridge' },
  { note: 'SI', octave: 1, midi: 59, isSharp: false, hotkey: '8', solfeggioHz: 741, chakra: 'Intuition' },
  { note: 'OM', octave: 1, midi: 60, isSharp: false, hotkey: '9', solfeggioHz: 852, chakra: 'Third Eye' },
  { note: 'LUX', octave: 1, midi: 62, isSharp: false, hotkey: '0', solfeggioHz: 963, chakra: 'Crown Apex' },
];

export default function LotusPianoFrequencyHealer() {
  const uniqueId = useId();
  const [activeTab, setActiveTab] = useState<'piano' | 'spinner' | 'healer' | 'tuner'>('piano');
  const [keyboardScale, setKeyboardScale] = useState<'pentatonic' | 'chromatic' | 'solfeggio'>('pentatonic');
  const [referenceA4, setReferenceA4] = useState<number>(432); // Default to Sovereign 432 Hz
  const [octaveShift, setOctaveShift] = useState<number>(0); // -1, 0, +1
  const [sustainPedal, setSustainPedal] = useState<boolean>(false);
  const [isPlayingArpeggio, setIsPlayingArpeggio] = useState<boolean>(false);
  const [masterVol, setMasterVol] = useState<number>(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [activeNotes, setActiveNotes] = useState<Record<string, boolean>>({});
  const [lastPlayedNote, setLastPlayedNote] = useState<{ name: string; hz: number } | null>(null);

  // Healer state
  const [isHealerPlaying, setIsHealerPlaying] = useState(false);
  const [selectedHealerFreq, setSelectedHealerFreq] = useState<number>(432);
  const [selectedBinaural, setSelectedBinaural] = useState<number>(10); // Alpha 10Hz
  const [healerWaveform, setHealerWaveform] = useState<'sine' | 'triangle' | 'chime'>('sine');
  const [showDeployGuide, setShowDeployGuide] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  // Trigger download of standalone /healer/index.html
  const handleDownloadStandalone = () => {
    const link = document.createElement('a');
    link.href = '/healer/index.html';
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyGitSnippet = () => {
    const snippet = `# Place index.html inside healer/ in your D9Enigma repo:
mkdir -p healer
# Copy the downloaded index.html into healer/index.html
git add healer/index.html
git commit -m "Deploy D9 Enigma Sacred Frequency Healer"
git push origin main
# In GitHub Repo Settings -> Pages: Choose Deploy from branch (main / root)`;
    navigator.clipboard.writeText(snippet);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2200);
  };

  // Canvas visualizer ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Sync volume with audio engine
  useEffect(() => {
    setMasterVolume(isMuted ? 0 : masterVol);
  }, [masterVol, isMuted]);

  // Handle healer state updates
  useEffect(() => {
    if (isHealerPlaying) {
      const droneState: HealingDroneState = {
        baseFreq: selectedHealerFreq,
        binauralOffset: selectedBinaural,
        waveform: healerWaveform,
        volume: isMuted ? 0 : masterVol,
      };
      healingEngine.update(droneState);
    }
  }, [selectedHealerFreq, selectedBinaural, healerWaveform, masterVol, isMuted, isHealerPlaying]);

  // Handle keyboard keydown shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      const keyUpper = e.key.toUpperCase();

      let currentKeys: PianoKey[] = ZEN_PENTATONIC_KEYS;
      if (keyboardScale === 'chromatic') currentKeys = PIANO_KEYS_NATURAL;
      if (keyboardScale === 'solfeggio') currentKeys = SOLFEGGIO_KEYBOARD_KEYS;

      const match = currentKeys.find((k) => k.hotkey?.toUpperCase() === keyUpper);
      if (match && !activeNotes[match.note + match.octave]) {
        triggerKey(match);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardScale, referenceA4, activeNotes, octaveShift, sustainPedal]);

  // Trigger piano note with octave shift & sustain
  const triggerKey = (k: PianoKey) => {
    let freq: number;
    if (k.solfeggioHz) {
      freq = k.solfeggioHz * Math.pow(2, octaveShift);
    } else {
      const shiftedMidi = k.midi + octaveShift * 12;
      freq = getMidiFrequency(shiftedMidi, referenceA4);
    }

    const duration = sustainPedal ? 4.8 : 2.2;
    playLotusNote(freq, 0.85, duration);

    const noteKey = k.note + (k.octave + octaveShift);
    setActiveNotes((prev) => ({ ...prev, [noteKey]: true }));
    setLastPlayedNote({
      name: `${k.note}${k.octave + octaveShift}`,
      hz: Math.round(freq * 100) / 100,
    });

    setTimeout(() => {
      setActiveNotes((prev) => ({ ...prev, [noteKey]: false }));
    }, 280);
  };

  // Play Sacred Lotus Arpeggio Melodic Sequence
  const playLotusArpeggio = () => {
    if (isPlayingArpeggio) return;
    setIsPlayingArpeggio(true);

    const sequence: PianoKey[] = [
      { note: 'C', octave: 4, midi: 60, isSharp: false },
      { note: 'E', octave: 4, midi: 64, isSharp: false },
      { note: 'G', octave: 4, midi: 67, isSharp: false },
      { note: 'A', octave: 4, midi: 69, isSharp: false },
      { note: 'C', octave: 5, midi: 72, isSharp: false },
      { note: 'E', octave: 5, midi: 76, isSharp: false },
      { note: 'D', octave: 5, midi: 74, isSharp: false },
      { note: 'A', octave: 4, midi: 69, isSharp: false },
      { note: 'G', octave: 4, midi: 67, isSharp: false },
    ];

    sequence.forEach((item, index) => {
      setTimeout(() => {
        triggerKey(item);
        if (index === sequence.length - 1) {
          setTimeout(() => setIsPlayingArpeggio(false), 800);
        }
      }, index * 340);
    });
  };

  // Toggle Healer Playback
  const toggleHealer = () => {
    if (isHealerPlaying) {
      healingEngine.stop();
      setIsHealerPlaying(false);
    } else {
      const droneState: HealingDroneState = {
        baseFreq: selectedHealerFreq,
        binauralOffset: selectedBinaural,
        waveform: healerWaveform,
        volume: isMuted ? 0 : masterVol,
      };
      healingEngine.start(droneState);
      setIsHealerPlaying(true);
    }
  };

  // Sacred Geometry Lotus Canvas Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rotation = 0;

    const render = () => {
      const analyser = getMasterAnalyser();
      let energy = 0.05;

      if (analyser) {
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        energy = Math.max(0.04, sum / (bufferLength * 255));
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const baseRadius = 45 + energy * 60;

      rotation += 0.006 + energy * 0.02;

      // Draw background ambient glow
      const grad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, baseRadius * 1.8);
      grad.addColorStop(0, `rgba(242, 125, 38, ${0.15 + energy * 0.35})`);
      grad.addColorStop(0.6, `rgba(242, 125, 38, ${0.03 + energy * 0.1})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw 12-petaled Sacred Lotus
      const numPetals = 12;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation);

      for (let i = 0; i < numPetals; i++) {
        const angle = (i * 2 * Math.PI) / numPetals;
        ctx.save();
        ctx.rotate(angle);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
          -baseRadius * 0.45,
          -baseRadius * 0.6,
          -baseRadius * 0.2,
          -baseRadius * 1.3,
          0,
          -baseRadius * 1.55
        );
        ctx.bezierCurveTo(
          baseRadius * 0.2,
          -baseRadius * 1.3,
          baseRadius * 0.45,
          -baseRadius * 0.6,
          0,
          0
        );

        ctx.strokeStyle = i % 2 === 0 ? 'rgba(242, 125, 38, 0.7)' : 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.fillStyle = i % 2 === 0 
          ? `rgba(242, 125, 38, ${0.06 + energy * 0.18})` 
          : `rgba(255, 255, 255, ${0.03 + energy * 0.08})`;
        ctx.fill();

        ctx.restore();
      }

      // Draw Inner Harmonic Core
      ctx.beginPath();
      ctx.arc(0, 0, 8 + energy * 18, 0, Math.PI * 2);
      ctx.fillStyle = '#F27D26';
      ctx.shadowColor = '#F27D26';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Set reference pitch with quick presets
  const handleSetPitchPreset = (pitch: number) => {
    setReferenceA4(pitch);
  };

  return (
    <section 
      id="lotus-healer" 
      className="relative py-16 lg:py-24 bg-[#080808] border-b border-white/10 text-[#E5E5E5] overflow-hidden"
    >
      {/* Subtle background grid & lotus halo */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#F27D26_1px,transparent_1px)] [background-size:24px_24px]" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/15 text-[10px] font-mono uppercase tracking-[0.25em] text-[#F27D26]">
            <Sparkles className="w-3 h-3 text-[#F27D26]" />
            <span>Sonic Bio-Resonance • 432 Hz Calibration</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black font-display uppercase tracking-tight text-white">
            The Lotus Piano & Frequency Healer
          </h2>

          <p className="text-sm sm:text-base text-[#E5E5E5]/70 font-normal leading-relaxed">
            Calibrate cognitive velocity and dissolve mental friction with 432 Hz organic harmonics, Solfeggio restorative waves, and an interactive resonant Lotus Piano designed for the 6-minute D9 dissolution intervals.
          </p>
        </div>

        {/* Standalone D9 Enigma Healer Banner & GitHub Pages Helper */}
        <div className="mb-8 border border-[#F27D26]/40 bg-gradient-to-r from-[#F27D26]/10 via-[#0A0A0B] to-neutral-950 p-4 sm:p-5 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#F27D26] text-black font-mono font-black text-[10px] uppercase tracking-wider">
                  D9 Enigma
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-[#F27D26] font-bold">
                  Dedicated Standalone Instrument
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
                Ready for GitHub Pages or offline use. Host directly at{' '}
                <code className="text-[#F27D26] bg-black/80 px-1.5 py-0.5 border border-white/10 font-mono text-xs">
                  fluidmotiontv-oss.github.io/D9Enigma/healer/index.html
                </code>
              </p>
              <p className="text-[11px] text-white/50">
                Pure zero-dependency HTML5/WebAudio application with 10 Solfeggio drones, binaural engine, Lotus piano, and kinetic spinner.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
              <a
                href="/healer/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#F27D26]/20 cursor-pointer"
              >
                <span>Launch Standalone</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleDownloadStandalone}
                className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/20 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                title="Download self-contained index.html"
              >
                <Download className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Download .html</span>
              </button>

              <button
                type="button"
                onClick={() => setShowDeployGuide(!showDeployGuide)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white/80 border border-white/10 font-mono text-xs transition-colors cursor-pointer"
              >
                <Code className="w-3.5 h-3.5" />
                <span>{showDeployGuide ? 'Hide Guide' : 'Deploy Guide'}</span>
              </button>
            </div>
          </div>

          {/* Collapsible GitHub Pages Deployment Guide */}
          {showDeployGuide && (
            <div className="mt-5 pt-4 border-t border-white/10 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-black/60 border border-white/10">
                  <div className="text-[#F27D26] font-mono font-bold text-[11px] mb-1">STEP 1: CREATE REPO</div>
                  <p className="text-white/70 text-[11px]">
                    Create a GitHub repo named <strong className="text-white">D9Enigma</strong> on account <code className="text-[#F27D26]">fluidmotiontv-oss</code>.
                  </p>
                </div>
                <div className="p-3 bg-black/60 border border-white/10">
                  <div className="text-[#F27D26] font-mono font-bold text-[11px] mb-1">STEP 2: ADD HEALER FOLDER</div>
                  <p className="text-white/70 text-[11px]">
                    Create a <code className="text-white">healer/</code> folder in the repo and place the downloaded <code className="text-[#F27D26]">index.html</code> inside it.
                  </p>
                </div>
                <div className="p-3 bg-black/60 border border-white/10">
                  <div className="text-[#F27D26] font-mono font-bold text-[11px] mb-1">STEP 3: ACTIVATE PAGES</div>
                  <p className="text-white/70 text-[11px]">
                    In Repo Settings &rarr; Pages, select branch <strong className="text-white">main</strong> and root folder <strong className="text-white">/</strong>, then click Save.
                  </p>
                </div>
              </div>

              <div className="relative">
                <pre className="p-3 bg-black/90 border border-white/10 text-[#a3e635] font-mono text-[11px] overflow-x-auto select-all">
{`# 1-Minute GitHub Pages Deploy Terminal Commands:
mkdir -p healer
# Place downloaded index.html inside healer/
git add healer/index.html
git commit -m "Deploy D9 Enigma Sacred Frequency Healer"
git push origin main`}
                </pre>
                <button
                  type="button"
                  onClick={copyGitSnippet}
                  className="absolute top-2 right-2 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white font-mono text-[10px] flex items-center gap-1.5 border border-white/20"
                >
                  {copiedCmd ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCmd ? 'Copied!' : 'Copy Script'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Master Control Bar */}
        <div className="bg-black/80 border border-white/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 mb-6 shadow-xl">
          {/* Navigation Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id={`tab-piano-${uniqueId}`}
              onClick={() => setActiveTab('piano')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer ${
                activeTab === 'piano'
                  ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-lg shadow-[#F27D26]/20'
                  : 'bg-white/5 text-[#E5E5E5]/80 border-white/10 hover:border-white/30'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>Lotus Piano</span>
            </button>

            <button
              id={`tab-spinner-${uniqueId}`}
              onClick={() => setActiveTab('spinner')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer ${
                activeTab === 'spinner'
                  ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-lg shadow-[#F27D26]/20'
                  : 'bg-white/5 text-[#E5E5E5]/80 border-white/10 hover:border-white/30'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Fidget Spinner</span>
              <span className="text-[9px] px-1.5 py-0.5 bg-amber-400/20 text-amber-300 border border-amber-400/40 rounded font-bold">
                Kinetic
              </span>
            </button>

            <button
              id={`tab-healer-${uniqueId}`}
              onClick={() => setActiveTab('healer')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer ${
                activeTab === 'healer'
                  ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-lg shadow-[#F27D26]/20'
                  : 'bg-white/5 text-[#E5E5E5]/80 border-white/10 hover:border-white/30'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Frequency Healer</span>
              {isHealerPlaying && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1" />
              )}
            </button>

            <button
              id={`tab-tuner-${uniqueId}`}
              onClick={() => setActiveTab('tuner')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer ${
                activeTab === 'tuner'
                  ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-lg shadow-[#F27D26]/20'
                  : 'bg-white/5 text-[#E5E5E5]/80 border-white/10 hover:border-white/30'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Precision Tuner</span>
            </button>
          </div>

          {/* Quick Pitch Standard Badge & Volume Controls */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-neutral-950 border border-white/10 px-3 py-1.5 text-[11px] font-mono">
              <span className="text-[#E5E5E5]/50 uppercase tracking-widest text-[9px]">Standard</span>
              <span className="text-[#F27D26] font-bold">A4 = {referenceA4} Hz</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 text-[#E5E5E5]/70 hover:text-white hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute'}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-[#F27D26]" />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : masterVol}
                onChange={(e) => {
                  setMasterVol(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="w-20 sm:w-28 accent-[#F27D26] cursor-pointer"
                aria-label="Master Volume"
              />
            </div>
          </div>
        </div>

        {/* Main Work Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Visualizer & Telemetry Radar Column (4 Columns on Desktop) */}
          <div className="lg:col-span-4 bg-black border border-white/15 p-6 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl space-y-5">
            <div className="w-full flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Waves className="w-4 h-4 text-[#F27D26]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#F27D26] font-bold">
                  Sacred Lotus Waveform
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#E5E5E5]/50 uppercase">
                {isHealerPlaying ? 'Continuous Wave' : lastPlayedNote ? 'Dynamic Harmonic' : 'Idle Resonance'}
              </span>
            </div>

            {/* Canvas Visualizer */}
            <div className="relative w-full aspect-square max-w-[280px] flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={280}
                height={280}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Readout Display */}
            <div className="w-full grid grid-cols-2 gap-3 text-[11px] font-mono pt-2 border-t border-white/10">
              <div className="p-2.5 bg-neutral-950 border border-white/10">
                <span className="text-[9px] text-[#E5E5E5]/40 uppercase tracking-widest block">Active Tone</span>
                <span className="text-white font-bold text-sm">
                  {isHealerPlaying 
                    ? `${selectedHealerFreq} Hz` 
                    : lastPlayedNote ? `${lastPlayedNote.name} (${lastPlayedNote.hz} Hz)` : 'Ready'}
                </span>
              </div>

              <div className="p-2.5 bg-neutral-950 border border-white/10">
                <span className="text-[9px] text-[#E5E5E5]/40 uppercase tracking-widest block">Pitch Reference</span>
                <span className="text-[#F27D26] font-bold text-sm">{referenceA4} Hz Natural</span>
              </div>
            </div>

            {/* Dissolution note */}
            <div className="p-3 bg-white/5 border border-white/10 text-[10px] text-[#E5E5E5]/70 leading-relaxed font-mono text-left w-full">
              <span className="text-[#F27D26] font-bold block mb-1">D9 RECALIBRATION PROTOCOL:</span>
              During the 6-minute D9 dissolution phase, play a 528Hz or 432Hz drone to purge residual neural tension before your next focus interval.
            </div>
          </div>

          {/* Interactive Instrument & Settings Column (8 Columns on Desktop) */}
          <div className="lg:col-span-8 bg-neutral-950 border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
            {/* TAB 1: THE LOTUS PIANO */}
            {activeTab === 'piano' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white flex items-center gap-2">
                      <Music className="w-5 h-5 text-[#F27D26]" />
                      <span>The Lotus Piano Keyboard</span>
                    </h3>
                    <p className="text-xs text-[#E5E5E5]/70 font-mono mt-0.5">
                      Rich harmonic acoustic lotus chime synth. Touch, click, or use physical keyboard keys.
                    </p>
                  </div>

                  {/* Scale selection */}
                  <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black border border-white/10 text-[10px] font-mono">
                    <button
                      onClick={() => setKeyboardScale('pentatonic')}
                      className={`px-2.5 py-1 uppercase tracking-wider transition-colors cursor-pointer ${
                        keyboardScale === 'pentatonic'
                          ? 'bg-[#F27D26] text-black font-black'
                          : 'text-[#E5E5E5]/60 hover:text-white'
                      }`}
                    >
                      Zen Pentatonic
                    </button>
                    <button
                      onClick={() => setKeyboardScale('chromatic')}
                      className={`px-2.5 py-1 uppercase tracking-wider transition-colors cursor-pointer ${
                        keyboardScale === 'chromatic'
                          ? 'bg-[#F27D26] text-black font-black'
                          : 'text-[#E5E5E5]/60 hover:text-white'
                      }`}
                    >
                      Full Chromatic
                    </button>
                    <button
                      onClick={() => setKeyboardScale('solfeggio')}
                      className={`px-2.5 py-1 uppercase tracking-wider transition-colors cursor-pointer ${
                        keyboardScale === 'solfeggio'
                          ? 'bg-[#F27D26] text-black font-black'
                          : 'text-[#E5E5E5]/60 hover:text-white'
                      }`}
                    >
                      Solfeggio Scale
                    </button>
                  </div>
                </div>

                {/* Auxiliary Controls: Octaves, Sustain & Arpeggiator */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-black/60 border border-white/10 text-xs font-mono">
                  {/* Octave Shift */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#E5E5E5]/50 uppercase tracking-widest">Octave:</span>
                    <div className="flex items-center gap-1">
                      {[-1, 0, 1].map((oct) => (
                        <button
                          key={oct}
                          onClick={() => setOctaveShift(oct)}
                          className={`px-2 py-1 text-[10px] border transition-colors cursor-pointer ${
                            octaveShift === oct
                              ? 'bg-[#F27D26] text-black border-[#F27D26] font-bold'
                              : 'bg-neutral-900 border-white/10 text-[#E5E5E5]/60 hover:text-white'
                          }`}
                        >
                          {oct === 0 ? 'Standard' : oct > 0 ? `+${oct}` : oct}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sustain Pedal Toggle */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSustainPedal(!sustainPedal)}
                      className={`px-3 py-1 text-[10px] uppercase font-bold border transition-colors cursor-pointer ${
                        sustainPedal
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          : 'bg-neutral-900 text-[#E5E5E5]/60 border-white/10 hover:text-white'
                      }`}
                    >
                      {sustainPedal ? 'Sustain: Active' : 'Sustain: Off'}
                    </button>

                    {/* Auto Arpeggiator */}
                    <button
                      onClick={playLotusArpeggio}
                      disabled={isPlayingArpeggio}
                      className="px-3 py-1 bg-[#F27D26]/20 hover:bg-[#F27D26]/30 text-[#F27D26] border border-[#F27D26]/50 text-[10px] uppercase font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{isPlayingArpeggio ? 'Playing...' : 'Play 432Hz Melody'}</span>
                    </button>
                  </div>
                </div>

                {/* Piano Visualizer Keys */}
                <div className="p-4 sm:p-6 bg-black border border-white/15 overflow-x-auto">
                  {keyboardScale === 'pentatonic' ? (
                    // Zen Lotus Pentatonic Layout (Cannot play a wrong note!)
                    <div className="flex items-stretch justify-center gap-2 sm:gap-3 min-w-[500px]">
                      {ZEN_PENTATONIC_KEYS.map((k) => {
                        const freq = getMidiFrequency(k.midi + octaveShift * 12, referenceA4);
                        const isTriggered = activeNotes[k.note + (k.octave + octaveShift)];

                        return (
                          <button
                            key={`${k.note}${k.octave}`}
                            onClick={() => triggerKey(k)}
                            className={`flex-1 h-44 sm:h-52 rounded-b-md border transition-all cursor-pointer flex flex-col justify-between p-3 relative select-none ${
                              isTriggered
                                ? 'bg-[#F27D26] text-black border-[#F27D26] scale-[0.98] shadow-lg shadow-[#F27D26]/40'
                                : 'bg-neutral-900 border-white/20 hover:border-[#F27D26]/60 hover:bg-neutral-800 text-[#E5E5E5]'
                            }`}
                          >
                            <span className={`text-[9px] font-mono uppercase tracking-widest ${isTriggered ? 'text-black/70' : 'text-[#F27D26]'}`}>
                              Key {k.hotkey}
                            </span>

                            <div className="text-center my-auto">
                              <span className="text-base sm:text-xl font-black font-display block">
                                {k.note}
                              </span>
                              <span className={`text-[9px] font-mono ${isTriggered ? 'text-black font-bold' : 'text-[#E5E5E5]/50'}`}>
                                {Math.round(freq)} Hz
                              </span>
                            </div>

                            <span className={`text-[8px] font-mono uppercase text-center ${isTriggered ? 'text-black font-bold' : 'text-[#E5E5E5]/40'}`}>
                              Octave {k.octave + octaveShift}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : keyboardScale === 'solfeggio' ? (
                    // Solfeggio Scale Layout (Direct access to all 9 restorative frequencies)
                    <div className="flex items-stretch justify-center gap-2 sm:gap-2.5 min-w-[620px]">
                      {SOLFEGGIO_KEYBOARD_KEYS.map((k) => {
                        const freq = (k.solfeggioHz || 432) * Math.pow(2, octaveShift);
                        const isTriggered = activeNotes[k.note + (k.octave + octaveShift)];

                        return (
                          <button
                            key={`${k.note}${k.octave}`}
                            onClick={() => triggerKey(k)}
                            className={`flex-1 h-44 sm:h-52 rounded-b-md border transition-all cursor-pointer flex flex-col justify-between p-2.5 relative select-none ${
                              isTriggered
                                ? 'bg-[#F27D26] text-black border-[#F27D26] scale-[0.98] shadow-lg shadow-[#F27D26]/40'
                                : 'bg-neutral-900 border-white/20 hover:border-[#F27D26]/60 hover:bg-neutral-800 text-[#E5E5E5]'
                            }`}
                          >
                            <span className={`text-[9px] font-mono uppercase tracking-widest ${isTriggered ? 'text-black/70' : 'text-[#F27D26]'}`}>
                              Key {k.hotkey}
                            </span>

                            <div className="text-center my-auto">
                              <span className="text-xs sm:text-sm font-black font-display text-[#F27D26] block">
                                {k.note}
                              </span>
                              <span className="text-sm sm:text-base font-bold font-mono text-white block mt-0.5">
                                {Math.round(freq)} Hz
                              </span>
                              <span className={`text-[8px] font-mono ${isTriggered ? 'text-black font-semibold' : 'text-[#E5E5E5]/50'} block mt-1 truncate`}>
                                {k.chakra}
                              </span>
                            </div>

                            <span className={`text-[8px] font-mono uppercase text-center ${isTriggered ? 'text-black font-bold' : 'text-[#E5E5E5]/40'}`}>
                              Solfeggio
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    // Full Chromatic Piano with White & Black Keys
                    <div className="relative flex justify-center min-w-[540px] select-none h-48 sm:h-56">
                      {PIANO_KEYS_NATURAL.filter((k) => !k.isSharp).map((k) => {
                        const freq = getMidiFrequency(k.midi + octaveShift * 12, referenceA4);
                        const isTriggered = activeNotes[k.note + (k.octave + octaveShift)];

                        return (
                          <button
                            key={`${k.note}${k.octave}`}
                            onClick={() => triggerKey(k)}
                            className={`w-12 sm:w-14 h-full border border-neutral-700 rounded-b-md flex flex-col justify-end p-2 transition-all cursor-pointer ${
                              isTriggered
                                ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-lg'
                                : 'bg-[#E5E5E5] hover:bg-white text-neutral-900'
                            }`}
                          >
                            <span className="text-xs font-black font-display uppercase">{k.note}{k.octave + octaveShift}</span>
                            <span className="text-[8px] font-mono text-neutral-600 block">{k.hotkey}</span>
                          </button>
                        );
                      })}

                      {/* Black Sharp Keys Overlay */}
                      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none">
                        <div className="relative flex justify-center min-w-[540px]">
                          {PIANO_KEYS_NATURAL.map((k, idx) => {
                            if (!k.isSharp) return null;
                            const isTriggered = activeNotes[k.note + (k.octave + octaveShift)];
                            const leftOffset = idx * 32 + 18;

                            return (
                              <button
                                key={`${k.note}${k.octave}`}
                                onClick={() => triggerKey(k)}
                                style={{ left: `${leftOffset}px` }}
                                className={`absolute top-0 w-8 sm:w-9 h-28 sm:h-32 rounded-b border border-white/20 z-10 pointer-events-auto flex flex-col justify-end p-1.5 transition-all cursor-pointer ${
                                  isTriggered
                                    ? 'bg-[#F27D26] text-black border-[#F27D26]'
                                    : 'bg-black hover:bg-neutral-800 text-white'
                                }`}
                              >
                                <span className="text-[9px] font-bold font-mono">{k.note}</span>
                                <span className="text-[8px] font-mono text-[#F27D26]">{k.hotkey}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Presets and Guidance */}
                <div className="p-4 bg-black border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-[#E5E5E5]/70">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-[#F27D26] shrink-0" />
                    <span>
                      Play chords freely: The Lotus engine uses natural acoustic resonance tuned to <strong>{referenceA4} Hz</strong>.
                    </span>
                  </div>
                  <div className="text-[10px] text-[#F27D26] font-bold uppercase tracking-wider">
                    Computer Keys: {keyboardScale === 'chromatic' ? 'A-L, W, E, T, Y, U' : '1-0'}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: KINETIC FIDGET SPINNER */}
            {activeTab === 'spinner' && (
              <div className="space-y-4">
                <FidgetSpinner embedded={true} />
              </div>
            )}

            {/* TAB 2: FREQUENCY HEALER (SOLFEGGIO SOUND BATH) */}
            {activeTab === 'healer' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white flex items-center gap-2">
                      <Radio className="w-5 h-5 text-[#F27D26]" />
                      <span>Solfeggio Frequency Sound Bath</span>
                    </h3>
                    <p className="text-xs text-[#E5E5E5]/70 font-mono mt-0.5">
                      Continuous therapeutic drones engineered to restore cellular, emotional, and cognitive alignment.
                    </p>
                  </div>

                  {/* Play / Stop Master Healer Button */}
                  <button
                    id={`toggle-healer-drone-${uniqueId}`}
                    onClick={toggleHealer}
                    className={`px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer shadow-lg active:scale-95 ${
                      isHealerPlaying
                        ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-500'
                        : 'bg-[#F27D26] hover:bg-[#ff8e38] text-black border-[#F27D26]'
                    }`}
                  >
                    {isHealerPlaying ? <Square className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-black" />}
                    <span>{isHealerPlaying ? 'Halt Healing Wave' : `Engage ${selectedHealerFreq} Hz Wave`}</span>
                  </button>
                </div>

                {/* 10 Solfeggio Tone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SOLFEGGIO_FREQUENCIES.map((freq) => {
                    const isSelected = selectedHealerFreq === freq.hz;

                    return (
                      <button
                        key={freq.hz}
                        onClick={() => {
                          setSelectedHealerFreq(freq.hz);
                          if (!isHealerPlaying) {
                            toggleHealer();
                          }
                        }}
                        className={`p-3.5 border text-left transition-all cursor-pointer flex items-start gap-3 relative ${
                          isSelected
                            ? 'bg-neutral-900 border-[#F27D26] shadow-md shadow-[#F27D26]/15'
                            : 'bg-black/60 border-white/10 hover:border-white/25 text-[#E5E5E5]'
                        }`}
                      >
                        <div 
                          className="w-10 h-10 border flex items-center justify-center font-mono font-black text-xs shrink-0"
                          style={{
                            borderColor: isSelected ? '#F27D26' : 'rgba(255,255,255,0.15)',
                            color: isSelected ? '#F27D26' : '#E5E5E5',
                            backgroundColor: isSelected ? 'rgba(242,125,38,0.15)' : 'transparent',
                          }}
                        >
                          {freq.hz}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-sm text-white uppercase tracking-tight">
                              {freq.name}
                            </span>
                            <span className="text-[9px] font-mono text-[#F27D26] uppercase">
                              {freq.chakra}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#E5E5E5]/70 mt-1 leading-snug line-clamp-2">
                            {freq.attribute}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Binaural Beat Layer Selection */}
                <div className="p-4 bg-black border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-[#F27D26] font-bold flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Binaural Brainwave Entrainment Pulse</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#E5E5E5]/50">
                      Best with headphones for stereo separation
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {BINAURAL_MODES.map((b) => {
                      const isSelected = selectedBinaural === b.offset;

                      return (
                        <button
                          key={b.offset}
                          onClick={() => setSelectedBinaural(b.offset)}
                          className={`p-2 border text-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#F27D26] text-black border-[#F27D26] font-bold'
                              : 'bg-neutral-950 border-white/10 text-[#E5E5E5]/70 hover:border-white/30'
                          }`}
                        >
                          <span className="text-[10px] font-mono block uppercase">{b.name}</span>
                          <span className={`text-[8px] font-mono ${isSelected ? 'text-black/80' : 'text-[#E5E5E5]/40'}`}>
                            {b.desc.split(' ')[0]} {b.desc.split(' ')[1]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Waveform Selector */}
                <div className="flex items-center justify-between text-xs font-mono text-[#E5E5E5]/70 pt-1">
                  <span>Waveform Shape:</span>
                  <div className="flex items-center gap-2">
                    {(['sine', 'triangle', 'chime'] as const).map((w) => (
                      <button
                        key={w}
                        onClick={() => setHealerWaveform(w)}
                        className={`px-3 py-1 border uppercase text-[10px] transition-colors cursor-pointer ${
                          healerWaveform === w
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-black border-white/10 hover:border-white/30 text-[#E5E5E5]/60'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: PRECISION TUNER & REFERENCE STANDARDS */}
            {activeTab === 'tuner' && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-white/10">
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-[#F27D26]" />
                    <span>Master Pitch Reference & Frequency Tuner</span>
                  </h3>
                  <p className="text-xs text-[#E5E5E5]/70 font-mono mt-0.5">
                    Calibrate the Sovereign Toolkit instruments to sacred organic harmonics or standard concert pitch.
                  </p>
                </div>

                {/* Reference Pitch Presets */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => handleSetPitchPreset(432)}
                    className={`p-4 border text-left transition-all cursor-pointer relative ${
                      referenceA4 === 432
                        ? 'bg-neutral-900 border-[#F27D26] shadow-md shadow-[#F27D26]/20'
                        : 'bg-black border-white/10 hover:border-white/30 text-[#E5E5E5]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-mono font-black text-[#F27D26]">432 Hz</span>
                      {referenceA4 === 432 && <Check className="w-4 h-4 text-[#F27D26]" />}
                    </div>
                    <div className="text-xs font-bold text-white uppercase mt-1">Sovereign Natural Standard</div>
                    <p className="text-[10px] text-[#E5E5E5]/60 mt-1 leading-relaxed">
                      Pythagorean tuning aligned with water molecules, phi ratio, and natural human circadian cycles.
                    </p>
                  </button>

                  <button
                    onClick={() => handleSetPitchPreset(440)}
                    className={`p-4 border text-left transition-all cursor-pointer relative ${
                      referenceA4 === 440
                        ? 'bg-neutral-900 border-[#F27D26] shadow-md shadow-[#F27D26]/20'
                        : 'bg-black border-white/10 hover:border-white/30 text-[#E5E5E5]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-mono font-black text-white">440 Hz</span>
                      {referenceA4 === 440 && <Check className="w-4 h-4 text-[#F27D26]" />}
                    </div>
                    <div className="text-xs font-bold text-white uppercase mt-1">ISO Concert Pitch</div>
                    <p className="text-[10px] text-[#E5E5E5]/60 mt-1 leading-relaxed">
                      Standard modern industrial concert pitch established in 1953 for orchestral standardization.
                    </p>
                  </button>

                  <button
                    onClick={() => handleSetPitchPreset(444)}
                    className={`p-4 border text-left transition-all cursor-pointer relative ${
                      referenceA4 === 444
                        ? 'bg-neutral-900 border-[#F27D26] shadow-md shadow-[#F27D26]/20'
                        : 'bg-black border-white/10 hover:border-white/30 text-[#E5E5E5]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-mono font-black text-amber-400">444 Hz</span>
                      {referenceA4 === 444 && <Check className="w-4 h-4 text-[#F27D26]" />}
                    </div>
                    <div className="text-xs font-bold text-white uppercase mt-1">528 Hz C-Scale Anchor</div>
                    <p className="text-[10px] text-[#E5E5E5]/60 mt-1 leading-relaxed">
                      Tunes A4 to 444 Hz so that C5 lands precisely at 528 Hz (the Solfeggio Transformation Tone).
                    </p>
                  </button>
                </div>

                {/* Precision Slider */}
                <div className="p-5 bg-black border border-white/15 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-mono uppercase text-white font-bold block">
                        Micro-Tuner Calibration Slider
                      </span>
                      <span className="text-[10px] font-mono text-[#E5E5E5]/50">
                        Adjust master reference pitch with 0.1 Hz precision
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-2xl font-mono font-black text-[#F27D26]">
                        {referenceA4.toFixed(1)} Hz
                      </span>
                      <span className="text-[9px] font-mono text-[#E5E5E5]/50 block">
                        {referenceA4 === 432 ? '0.0 Cents (Sovereign)' : `${(1200 * Math.log2(referenceA4 / 432)).toFixed(1)} Cents from 432Hz`}
                      </span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="415"
                    max="445"
                    step="0.5"
                    value={referenceA4}
                    onChange={(e) => setReferenceA4(parseFloat(e.target.value))}
                    className="w-full accent-[#F27D26] cursor-pointer"
                    aria-label="Reference A4 Tuning Pitch"
                  />

                  <div className="flex justify-between text-[9px] font-mono text-[#E5E5E5]/40">
                    <span>415 Hz (Baroque)</span>
                    <span>432 Hz (Natural)</span>
                    <span>440 Hz (Concert)</span>
                    <span>444 Hz (528 Anchor)</span>
                  </div>
                </div>

                {/* Reference Tone Beep / Test */}
                <div className="p-4 bg-neutral-900 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs font-mono">
                    <strong className="text-white">A4 Reference Tuning Tone:</strong>{' '}
                    <span className="text-[#E5E5E5]/70">Play test reference tone to tune acoustic instruments</span>
                  </div>

                  <button
                    onClick={() => playLotusNote(referenceA4, 0.9, 3.0)}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-[#F27D26] fill-[#F27D26]" />
                    <span>Sound A4 ({referenceA4} Hz)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
