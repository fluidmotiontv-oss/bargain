import { useState, useEffect, useRef, useId } from 'react';
import { 
  X, 
  Compass, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Check, 
  Copy, 
  Layers, 
  Zap, 
  Cpu, 
  Gauge, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface HorizonEngineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const HORIZON_CYCLES = [
  { id: 1, name: 'Dawn Horizon', type: 'Calibration', time: '06:00 - 06:54', pace: 'Quiet Alignment', freq: '432 Hz' },
  { id: 2, name: 'Velocity Ascent', type: 'Deep Run 1', time: '07:00 - 07:54', pace: 'High Cognitive Torque', freq: '528 Hz' },
  { id: 3, name: 'Apex Approach', type: 'Deep Run 2', time: '08:00 - 08:54', pace: 'Flow State Induction', freq: '639 Hz' },
  { id: 4, name: 'Apex Peak', type: 'Meridian Zenith', time: '09:00 - 09:54', pace: '100% Pure Architecture', freq: '741 Hz' },
  { id: 5, name: 'Sovereign Midpoint', type: 'Re-centering', time: '10:00 - 10:54', pace: 'Synthesis & Refactor', freq: '852 Hz' },
  { id: 6, name: 'Secondary Meridian', type: 'Deep Run 3', time: '11:00 - 11:54', pace: 'Shippable Execution', freq: '963 Hz' },
  { id: 7, name: 'Dusk Transition', type: 'Harvesting', time: '12:00 - 12:54', pace: 'Output Archiving', freq: '528 Hz' },
  { id: 8, name: 'Twilight Synthesis', type: 'Strategic Review', time: '13:00 - 13:54', pace: 'Loose Synthesis', freq: '432 Hz' },
  { id: 9, name: 'Dissolution', type: 'Complete Decoupling', time: '14:00 - 14:54', pace: 'Autonomous Shutdown', freq: '216 Hz' },
];

export default function HorizonEngineModal({
  isOpen,
  onClose,
  onCheckout,
}: HorizonEngineModalProps) {
  const uniqueId = useId();
  const [selectedCycleId, setSelectedCycleId] = useState(4);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [copiedManifest, setCopiedManifest] = useState(false);

  // Audio synthesizer ref
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const selectedCycle = HORIZON_CYCLES.find((c) => c.id === selectedCycleId) || HORIZON_CYCLES[3];

  // Clean up audio on unmount or close
  useEffect(() => {
    if (!isOpen && isAudioPlaying) {
      stopAudio();
    }
  }, [isOpen, isAudioPlaying]);

  const toggleAudio = () => {
    if (isAudioPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const startAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(108, ctx.currentTime); // Deep warm foundational drone

      // Fade in gently
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      oscillatorRef.current = osc;
      gainNodeRef.current = gain;
      setIsAudioPlaying(true);
    } catch {
      // Audio autoplay permission handling
      setIsAudioPlaying(false);
    }
  };

  const stopAudio = () => {
    try {
      if (gainNodeRef.current && audioContextRef.current) {
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.3);
      }
      setTimeout(() => {
        oscillatorRef.current?.stop();
        audioContextRef.current?.close();
        audioContextRef.current = null;
        setIsAudioPlaying(false);
      }, 350);
    } catch {
      setIsAudioPlaying(false);
    }
  };

  const copyEngineManifest = () => {
    const manifest = JSON.stringify({
      engine: 'The Horizon Engine',
      build: '2.4-AUTONOMOUS',
      status: 'GIVEN_AWAY_FREE',
      rationale: 'Looks expensive, too busy right now to sell as standalone',
      targetCycle: selectedCycle,
      pacingStandard: '54 minutes ultradian execution, 6 minutes dissolution',
      velocityMultiplier: '3.4x',
      timestamp: new Date().toISOString(),
    }, null, 2);

    navigator.clipboard.writeText(manifest);
    setCopiedManifest(true);
    setTimeout(() => setCopiedManifest(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby={`horizon-modal-title-${uniqueId}`}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0A0A] border-2 border-white/20 text-[#E5E5E5] shadow-2xl flex flex-col"
      >
        {/* Header Ribbon */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-black flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#F27D26]/10 border border-[#F27D26]/40 flex items-center justify-center text-[#F27D26]">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id={`horizon-modal-title-${uniqueId}`} className="text-lg sm:text-xl font-black font-display uppercase tracking-tight text-white">
                  The Horizon Engine
                </h2>
                <span className="px-2 py-0.5 bg-[#F27D26] text-black text-[9px] font-mono font-black uppercase tracking-wider">
                  $0 Free Giveaway
                </span>
              </div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#E5E5E5]/60">
                Autonomous Trajectory Pacing & Horizon Horizon Mapping Instrument
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Horizon Engine"
            className="p-2 text-[#E5E5E5]/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8 text-left">
          {/* Transparent Backstory Banner */}
          <div className="p-5 bg-neutral-950 border border-[#F27D26]/30 relative overflow-hidden">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#F27D26] shrink-0 mt-0.5" />
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="font-mono text-[#F27D26] font-bold uppercase tracking-wider text-[11px]">
                  Why Is This Given Away Free?
                </div>
                <p className="text-[#E5E5E5]/90 leading-relaxed">
                  We engineered the Horizon Engine to look, feel, and calculate like an expensive enterprise-grade software instrument. 
                  However, our core engineering team is completely focused on shipping sovereign code and we are simply <strong className="text-white">too busy right now</strong> to run sales calls, onboarding demos, or a secondary high-ticket funnel.
                </p>
                <p className="text-[#E5E5E5]/70 text-xs font-mono">
                  Instead of shelving it or locking it behind an expensive tier, we decided to give the entire engine away unconditionally as a subtle hero product with the Sovereign Toolkit.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Horizon Scope */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#F27D26] font-bold block">
                  Interactive Horizon Vector
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-white">
                  9 Ultradian Waves of Autonomous Time
                </h3>
              </div>

              {/* Focus Drone Audio Synthesizer */}
              <button
                onClick={toggleAudio}
                className={`px-3 py-1.5 border text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                  isAudioPlaying
                    ? 'bg-[#F27D26] text-black border-[#F27D26] font-black'
                    : 'bg-white/5 text-[#E5E5E5]/80 border-white/15 hover:border-white/30'
                }`}
              >
                {isAudioPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{isAudioPlaying ? 'Drone Active (108Hz)' : 'Play Ambient Focus Drone'}</span>
              </button>
            </div>

            {/* Visual Arc Selector */}
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
              {HORIZON_CYCLES.map((cycle) => {
                const isSelected = cycle.id === selectedCycleId;
                return (
                  <button
                    key={cycle.id}
                    onClick={() => setSelectedCycleId(cycle.id)}
                    className={`p-2.5 border text-center transition-all cursor-pointer flex flex-col justify-between h-20 ${
                      isSelected
                        ? 'bg-[#F27D26] text-black border-[#F27D26] shadow-lg shadow-[#F27D26]/20'
                        : 'bg-black/60 border-white/10 hover:border-white/30 text-[#E5E5E5]'
                    }`}
                  >
                    <span className={`text-[9px] font-mono uppercase tracking-widest ${isSelected ? 'text-black/70' : 'text-[#E5E5E5]/40'}`}>
                      C0{cycle.id}
                    </span>
                    <span className="text-xs font-black font-display uppercase tracking-tight line-clamp-1">
                      {cycle.name.split(' ')[0]}
                    </span>
                    <span className={`text-[8px] font-mono ${isSelected ? 'text-black font-bold' : 'text-[#F27D26]'}`}>
                      54m
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Cycle Telemetry Display */}
            <div className="p-6 bg-black border border-white/15 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-black font-display uppercase text-white">
                      Cycle 0{selectedCycle.id}: {selectedCycle.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-white/10 text-[#F27D26] uppercase">
                      {selectedCycle.type}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#E5E5E5]/60 mt-1">
                    Temporal Window: {selectedCycle.time} • Harmonic Resonance: {selectedCycle.freq}
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5E5E5]/50 block">
                    Execution Pace
                  </span>
                  <span className="text-sm font-bold text-[#F27D26] uppercase font-mono">
                    {selectedCycle.pace}
                  </span>
                </div>
              </div>

              {/* 3 Precision Telemetry Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3 bg-neutral-950 border border-white/10">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase text-[#E5E5E5]/60 tracking-wider">
                    <Gauge className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Focus Velocity</span>
                  </div>
                  <div className="text-xl font-mono font-bold text-white mt-1">3.4x Peak</div>
                  <div className="text-[10px] text-[#E5E5E5]/50 mt-0.5">Ultradian biological alignment</div>
                </div>

                <div className="p-3 bg-neutral-950 border border-white/10">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase text-[#E5E5E5]/60 tracking-wider">
                    <Cpu className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Cycle Budget</span>
                  </div>
                  <div className="text-xl font-mono font-bold text-white mt-1">54m / 6m</div>
                  <div className="text-[10px] text-[#E5E5E5]/50 mt-0.5">54m Sprint + 6m Dissolution</div>
                </div>

                <div className="p-3 bg-neutral-950 border border-white/10">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase text-[#E5E5E5]/60 tracking-wider">
                    <Layers className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Licensing Status</span>
                  </div>
                  <div className="text-xl font-mono font-bold text-[#F27D26] mt-1">$0 Unlocked</div>
                  <div className="text-[10px] text-[#E5E5E5]/50 mt-0.5">Commercial & Personal use</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/10">
            <button
              onClick={copyEngineManifest}
              className="py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/15 text-[#E5E5E5] text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copiedManifest ? (
                <>
                  <Check className="w-4 h-4 text-[#F27D26]" />
                  <span>Manifest Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Horizon Engine Telemetry JSON</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="py-3 px-6 bg-[#F27D26] hover:bg-[#ff8e38] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#F27D26]/20 active:scale-95 cursor-pointer"
              >
                <span>Claim With The Sovereign Toolkit ($27)</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="p-4 bg-black border-t border-white/10 text-center text-[10px] font-mono uppercase tracking-widest text-[#E5E5E5]/50 flex items-center justify-center gap-3">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
          <span>The Horizon Engine • Permanent Autonomous License Included With Toolkit</span>
        </div>
      </div>
    </div>
  );
}
