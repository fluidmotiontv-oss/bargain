import { useState, useEffect, useId } from 'react';
import { calculateD9State, convertStandardToD9 } from '../utils/d9Time';
import { D9ClockState } from '../types';
import { Clock, Zap, Waves, Sparkles, Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface D9ClockProps {
  onExploreApex?: () => void;
}

export default function D9Clock({ onExploreApex }: D9ClockProps) {
  const [clockState, setClockState] = useState<D9ClockState>(() => calculateD9State());
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [converterInput, setConverterInput] = useState('14:30');
  const [activeTab, setActiveTab] = useState<'live' | 'converter'>('live');
  const uniqueId = useId();

  // Tick clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setClockState(calculateD9State(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simple web audio tone for Apex focus cue if sound is enabled
  const playChime = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(432, audioCtx.currentTime); // 432 Hz harmonic
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);
    } catch {
      // Ignore if audio is blocked by browser policy
    }
  };

  const convertedResult = convertStandardToD9(converterInput);

  // Math for the circular SVG clock dial
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  // Fraction of 54 minutes
  const strokeDashoffset = circumference - (circumference * clockState.progressPercent) / 100;

  return (
    <div id={`d9-clock-${uniqueId}`} className="relative bg-[#080808] border border-white/15 p-6 sm:p-8 shadow-2xl overflow-hidden">
      {/* Background ambient glow according to phase */}
      <div 
        className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-opacity duration-1000 ${
          clockState.isApex ? 'bg-[#F27D26]/20 opacity-100' : 'bg-white/5 opacity-50'
        }`} 
      />
      <div 
        className={`absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-opacity duration-1000 ${
          clockState.isApex ? 'bg-[#F27D26]/15 opacity-100' : 'bg-white/5 opacity-50'
        }`} 
      />

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/5 flex items-center justify-center border border-white/10">
            <Clock className="w-4 h-4 text-[#F27D26]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#F27D26]">
                Sovereign Chronometer
              </span>
              <span className="inline-flex items-center px-2 py-0.5 text-[9px] font-mono font-bold bg-white/10 text-white border border-white/20 uppercase tracking-widest">
                54-Min
              </span>
            </div>
            <h3 className="text-base font-black uppercase text-[#E5E5E5] font-display tracking-tight">
              Cycle {clockState.activeCycle} of 9
            </h3>
          </div>
        </div>

        {/* Mode switcher & audio toggle */}
        <div className="flex items-center gap-2">
          <button
            id={`d9-toggle-sound-${uniqueId}`}
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              if (!soundEnabled) playChime();
            }}
            className={`p-2 text-xs font-bold border transition-colors cursor-pointer ${
              soundEnabled 
                ? 'bg-[#F27D26] border-[#F27D26] text-black' 
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
            title={soundEnabled ? 'Chimes enabled' : 'Enable ambient chime'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <div className="flex p-1 bg-black border border-white/10">
            <button
              id={`tab-live-${uniqueId}`}
              onClick={() => setActiveTab('live')}
              className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer ${
                activeTab === 'live' 
                  ? 'bg-[#F27D26] text-black' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Live Dial
            </button>
            <button
              id={`tab-converter-${uniqueId}`}
              onClick={() => setActiveTab('converter')}
              className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer ${
                activeTab === 'converter' 
                  ? 'bg-[#F27D26] text-black' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Converter
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'live' ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Radial Dial Display */}
          <div className="md:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-56 h-56 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 200 200">
                {/* Background full circle track */}
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  className="stroke-white/10 fill-none"
                  strokeWidth="6"
                />
                
                {/* Apex focus zone indicator */}
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  className="stroke-[#F27D26]/30 fill-none"
                  strokeWidth="10"
                  strokeDasharray={`${circumference * 0.65} ${circumference * 0.35}`}
                  strokeDashoffset={-circumference * 0.18}
                />

                {/* Active progress arc */}
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  className={`fill-none transition-all duration-700 ${
                    clockState.isApex 
                      ? 'stroke-[#F27D26] filter drop-shadow-[0_0_10px_rgba(242,125,38,0.5)]' 
                      : 'stroke-white/80 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]'
                  }`}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="square"
                />
              </svg>

              {/* Centered Readout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="text-[9px] font-mono tracking-[0.25em] uppercase text-[#F27D26] font-bold">
                  {clockState.isApex ? '⚡ APEX WINDOW' : clockState.phase.toUpperCase()}
                </div>
                <div className="text-3xl sm:text-4xl font-mono font-light text-[#E5E5E5] tracking-tight my-0.5">
                  {String(clockState.minutesInCycle).padStart(2, '0')}:
                  <span className="text-[#F27D26] font-bold">
                    {String(clockState.secondsInMinute).padStart(2, '0')}
                  </span>
                </div>
                <div className="text-[10px] text-white/50 font-mono tracking-widest uppercase">
                  / 54:00 Mins
                </div>
              </div>
            </div>

            {/* Apex Status Tag */}
            <div className="mt-3 flex items-center gap-2">
              <span 
                className={`inline-block w-2.5 h-2.5 ${
                  clockState.isApex ? 'bg-[#F27D26] animate-pulse' : 'bg-white/60'
                }`} 
              />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5E5E5]">
                {clockState.isApex 
                  ? `${clockState.apexRemainingMinutes}m Apex Remaining` 
                  : clockState.phase === 'Ascent' 
                  ? 'Priming Focus (Ascent)' 
                  : 'Tide Dissolution Buffer'}
              </span>
            </div>
          </div>

          {/* Cycle Details & Breakdown */}
          <div className="md:col-span-6 space-y-4">
            <div className="p-4 bg-black/60 border border-white/10">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F27D26] font-bold mb-1">
                CURRENT SOVEREIGN ARC
              </div>
              <div className="text-sm font-black uppercase text-[#E5E5E5] flex items-center gap-2 font-display">
                <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
                {clockState.cycleName}
              </div>
              <p className="text-xs text-[#E5E5E5]/70 mt-1 leading-relaxed">
                Standard local time: <span className="font-mono text-white font-bold">{clockState.standardTimeStr}</span>.
                6 minutes are reserved for the Tide Buffer (Minutes 54–59).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-black/40 border border-white/10">
                <div className="text-[9px] font-mono text-[#F27D26] uppercase tracking-[0.2em] font-bold">APEX FOCUS</div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5 uppercase">
                  <Zap className="w-3 h-3 text-[#F27D26]" />
                  Mins 10 – 45
                </div>
                <div className="text-[10px] text-white/50 mt-0.5">36 min peak flow</div>
              </div>

              <div className="p-3 bg-black/40 border border-white/10">
                <div className="text-[9px] font-mono text-white/60 uppercase tracking-[0.2em] font-bold">TIDE BUFFER</div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5 uppercase">
                  <Waves className="w-3 h-3 text-[#F27D26]" />
                  Mins 54 – 59
                </div>
                <div className="text-[10px] text-white/50 mt-0.5">6 min cognitive reset</div>
              </div>
            </div>

            <button
              id={`learn-apex-btn-${uniqueId}`}
              onClick={onExploreApex}
              className="w-full py-2.5 px-3 bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between border border-white/10 transition-colors cursor-pointer"
            >
              <span>Why 54 Minutes Matches Ultradian Curves</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F27D26]" />
            </button>
          </div>
        </div>
      ) : (
        /* Converter Mode */
        <div className="mt-6 space-y-5">
          <div>
            <label className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] mb-2">
              Select standard industrial time:
            </label>
            <div className="flex items-center gap-3">
              <input
                id={`converter-time-input-${uniqueId}`}
                type="time"
                value={converterInput}
                onChange={(e) => setConverterInput(e.target.value)}
                className="px-4 py-2 bg-black border border-white/20 text-white font-mono text-base focus:outline-none focus:border-[#F27D26]"
              />
              <div className="text-xs text-[#E5E5E5]/70">
                Convert standard calendar slots into D9 cycles.
              </div>
            </div>
          </div>

          <div className="p-4 bg-black border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F27D26] font-bold">
                SOVEREIGN CYCLE:
              </span>
              <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${
                convertedResult.isApex 
                  ? 'bg-[#F27D26] text-black' 
                  : 'bg-white/10 text-white'
              }`}>
                {convertedResult.isApex ? 'Apex Focus Window' : 'Tide/Ascent Period'}
              </span>
            </div>
            
            <div className="text-base font-black uppercase text-[#E5E5E5] font-display">
              Cycle {convertedResult.d9Cycle}: {convertedResult.cycleName}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
              <div>
                <span className="text-[10px] text-white/50 font-mono block uppercase tracking-wider">SOVEREIGN MINUTE</span>
                <span className="text-sm font-mono text-white font-bold">
                  Minute {convertedResult.minuteInD9} of 54
                </span>
              </div>
              <div>
                <span className="text-[10px] text-white/50 font-mono block uppercase tracking-wider">PHASE STATUS</span>
                <span className="text-sm text-white">
                  {convertedResult.statusText}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
