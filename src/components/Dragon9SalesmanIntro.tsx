import { useState, useEffect, useRef, useId } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Clock,
  Zap,
  ArrowRight,
  Copy,
  Check,
  Flame,
  ShieldCheck,
  Sliders,
  Radio,
  FileText,
} from 'lucide-react';
import { CopyAngle } from '../types';

interface Dragon9SalesmanIntroProps {
  onCheckout: () => void;
  onApplyAngle?: (angle: CopyAngle) => void;
  activeAngle?: CopyAngle;
}

interface PitchAct {
  act: string;
  title: string;
  hook: string;
  body: string[];
  callout: string;
  timingSec: number;
}

const PITCH_ACTS: PitchAct[] = [
  {
    act: 'ACT I',
    title: 'The 1884 Railroad Trap',
    hook: 'Who sold you that clock on your wrist?',
    body: [
      'Look down at your wrist. Look up at your computer monitor. Who told you an hour was sixty minutes? Who convinced you that sitting in an ergonomic chair for sixty consecutive minutes equals productive human genius?',
      'In October 1884, twenty-five diplomats sat in Washington D.C. at the International Meridian Conference to synchronize railroad steel and factory steam whistles. They did not design the 60-minute hour for human creativity. They built it for coal shovels and punch cards.',
      'And for a hundred and forty years, nobody questioned it. Until right now.',
    ],
    callout: 'You do not run on coal. You run on biology.',
    timingSec: 25,
  },
  {
    act: 'ACT II',
    title: 'The Desynchronization Wall',
    hook: 'Why your brain shuts down at minute forty-five.',
    body: [
      'Have you ever wondered why you hit a brick wall at minute forty-five of every single hour? Your eyes burn. Your dopamine plummets. You start opening Twitter, checking Slack, or staring at a glowing glass rectangle like a zombie.',
      'And what do you do? You blame yourself! You think you lack discipline. You grab another cold espresso and force yourself to grind for fifteen more minutes just because the mechanical clock on the wall says "the hour is not over."',
      'That is not a discipline failure, friend. That is biological desynchronization. You are forcing a living, pulsing nervous system into an 1884 iron machine.',
    ],
    callout: 'The 15 minutes of post-Apex friction is where creative burnout is born.',
    timingSec: 30,
  },
  {
    act: 'ACT III',
    title: 'Enter Dragon 9: Synchronise Time',
    hook: 'The biological clock that synchronizes your creative current.',
    body: [
      'Enter Dragon 9: Synchronise Time. Human focus does not operate in base-60 chunks. It pulses in natural ultradian arcs.',
      'Dragon 9 divides your daytime into nine sovereign focus cycles. Each cycle is exactly fifty-four minutes: a 9-minute priming ascent, a 36-minute peak Apex window where your prefrontal cortex operates in effortless flow, and a 9-minute descent.',
      'Between every cycle lies a 6-minute sacred dissolution window. When you synchronize with Dragon 9, you do not fight time—time surrenders to your command.',
    ],
    callout: '36 minutes of synchronized Apex focus produces more leverage than six hours of calendar grind.',
    timingSec: 30,
  },
  {
    act: 'ACT IV',
    title: 'The Math of Freedom',
    hook: 'How the 60-minute hour steals 292 hours from you every year.',
    body: [
      'Let us do the cold, undeniable math. Every single standard hour you work, you waste at least six minutes in low-grade cognitive friction and attention residue.',
      'If you work eight hours a day, that is 48 wasted minutes every day. Over a year, that is 292 hours—twelve entire 24-hour days of your life burned at the altar of an 1884 railroad agreement.',
      'Dragon 9 hands those 292 hours directly back to you. That is three weeks of vacation, an entire book written, or a micro-SaaS shipped to market.',
    ],
    callout: '292 hours a year recovered. That is the sovereign dividend.',
    timingSec: 25,
  },
  {
    act: 'ACT V',
    title: 'The Twenty-Seven Dollar Heist',
    hook: 'One single payment. Zero recurring traps. Instant sovereignty.',
    body: [
      'Now here is the pitch, plain and unapologetic: You do not need another $99-a-month productivity SaaS. You do not need another subscription eating your margin while you sleep.',
      'For twenty-seven dollars—less than a lukewarm steak in Austin—you get the Live Dragon 9 Desktop Engine, the 9-Cycle Sovereign Calendar, the Apex Ritual Protocols, the 432 Hz Lotus Healer, and the Complete Sovereign Whitepapers.',
      'One transaction. Instant ZIP and Notion vault delivery. 30-day zero-risk sovereign pledge. Synchronise your time right now, or let a dead Scottish railroad clerk own the rest of your life.',
    ],
    callout: 'Twenty-seven dollars once. Not a monthly subscription. Ever.',
    timingSec: 30,
  },
];

export default function Dragon9SalesmanIntro({
  onCheckout,
  onApplyAngle,
  activeAngle,
}: Dragon9SalesmanIntroProps) {
  const uniqueId = useId();
  const [activeActIndex, setActiveActIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.1);
  const [isCopied, setIsCopied] = useState(false);
  const [dailyHours, setDailyHours] = useState<number>(8);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentAct = PITCH_ACTS[activeActIndex];

  // Mathematical recovery calculations
  const minutesWastedDaily = dailyHours * 6;
  const hoursWastedAnnually = Math.round((minutesWastedDaily * 365) / 60);
  const daysLostAnnually = (hoursWastedAnnually / 24).toFixed(1);
  const reclaimedDollarValue = hoursWastedAnnually * 100; // Assuming modest $100/hr cognitive output
  const roiMultiplier = Math.round(reclaimedDollarValue / 27);

  // Stop speech when unmounting
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Speech synthesis playback
  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser. Please read the transcript below!');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();

    // Prepare complete pitch or current act
    const textToRead = `${currentAct.title}. ${currentAct.hook}. ${currentAct.body.join(' ')} ${currentAct.callout}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = speechRate;
    utterance.pitch = 1.05;

    // Pick best available English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) =>
        v.lang.startsWith('en') &&
        (v.name.includes('Daniel') ||
          v.name.includes('Natural') ||
          v.name.includes('Google') ||
          v.name.includes('Samantha'))
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
      // Auto-advance to next act if not at the end
      if (activeActIndex < PITCH_ACTS.length - 1) {
        setActiveActIndex((prev) => prev + 1);
      }
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const copyPitchScript = () => {
    const fullScript = PITCH_ACTS.map(
      (act) => `=== ${act.act}: ${act.title} ===\n${act.hook}\n\n${act.body.join('\n\n')}\n\n[PUNCHLINE]: ${act.callout}\n`
    ).join('\n----------------------------------------\n\n');

    navigator.clipboard.writeText(fullScript);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <section
      id="dragon9-salesman"
      className="relative py-16 sm:py-24 bg-[#080808] border-b border-white/15 overflow-hidden"
    >
      {/* Background Ambience & Flare */}
      <div 
        className="absolute top-0 right-1/4 w-96 h-96 bg-[#F27D26]/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-600/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F27D26]/10 border border-[#F27D26]/30 text-[10px] font-mono uppercase tracking-[0.25em] text-[#F27D26]">
            <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>The Master Pitch • Dragon 9: Synchronise Time</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display uppercase tracking-tight text-white">
            Stop Paying A Dead Railroad Clerk With Your Life.
          </h2>

          <p className="text-sm sm:text-base text-[#E5E5E5]/75 font-normal leading-relaxed">
            Listen to the magnetic direct-response pitch that breaks the 1884 industrial clock conspiracy and introduces the 54-minute Dragon 9 biological synchronization engine.
          </p>
        </div>

        {/* Master Salesman Card */}
        <div className="bg-black border border-white/20 shadow-2xl overflow-hidden mb-12">
          {/* Top Voice & Control Header */}
          <div className="p-4 sm:p-6 bg-neutral-950 border-b border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F27D26] p-1 flex items-center justify-center shrink-0 shadow-md shadow-[#F27D26]/20">
                <Radio className="w-5 h-5 text-black animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-black font-display uppercase tracking-wider text-white">
                    Dragon 9 Voice Engine
                  </span>
                  <span className="text-[9px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono uppercase font-bold">
                    Interactive Closer
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#E5E5E5]/60">
                  {isSpeaking ? 'Now Narrating: ' + currentAct.title : 'Ready to pitch • Web Speech Voice Synthesizer'}
                </span>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Speed rate toggle */}
              <div className="flex items-center gap-1 bg-black border border-white/10 px-2 py-1 text-[10px] font-mono">
                <span className="text-[#E5E5E5]/40 uppercase text-[9px]">Pace:</span>
                {[1.0, 1.15, 1.3].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => {
                      setSpeechRate(rate);
                      if (isSpeaking) {
                        toggleSpeech();
                        setTimeout(() => toggleSpeech(), 100);
                      }
                    }}
                    className={`px-1.5 py-0.5 cursor-pointer ${
                      speechRate === rate ? 'text-[#F27D26] font-bold' : 'text-[#E5E5E5]/50 hover:text-white'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              {/* Master Play Button */}
              <button
                id={`play-salesman-speech-${uniqueId}`}
                onClick={toggleSpeech}
                className={`px-4 py-2 text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer shadow-lg active:scale-95 ${
                  isSpeaking
                    ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-500'
                    : 'bg-[#F27D26] hover:bg-[#ff8e38] text-black border-[#F27D26]'
                }`}
              >
                {isSpeaking ? <Pause className="w-3.5 h-3.5 fill-white" /> : <Play className="w-3.5 h-3.5 fill-black" />}
                <span>{isSpeaking ? 'Pause Narration' : `Read ${currentAct.act} Aloud`}</span>
              </button>

              {/* Copy Script */}
              <button
                onClick={copyPitchScript}
                className="p-2 bg-white/5 hover:bg-white/10 text-[#E5E5E5] border border-white/15 transition-colors cursor-pointer"
                title="Copy Full Salesman Script to Clipboard"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Animated Equalizer Visualizer (Visible during speech) */}
          {isSpeaking && (
            <div className="h-2 bg-[#F27D26]/10 flex items-center justify-between px-6 overflow-hidden">
              {Array.from({ length: 32 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 bg-[#F27D26] animate-pulse"
                  style={{
                    height: `${Math.max(20, Math.sin(i * 0.4) * 80 + 20)}%`,
                    animationDuration: `${0.3 + (i % 5) * 0.15}s`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Acts Navigation Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-white/15 bg-black">
            {PITCH_ACTS.map((act, index) => {
              const isSelected = activeActIndex === index;
              return (
                <button
                  key={act.act}
                  onClick={() => {
                    setActiveActIndex(index);
                    if (isSpeaking) {
                      window.speechSynthesis.cancel();
                      setIsSpeaking(false);
                    }
                  }}
                  className={`p-3.5 text-left border-r border-b sm:border-b-0 border-white/10 transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-neutral-900 text-white font-bold'
                      : 'text-[#E5E5E5]/60 hover:text-white hover:bg-neutral-950'
                  }`}
                >
                  <span className={`text-[9px] font-mono block uppercase tracking-widest ${isSelected ? 'text-[#F27D26]' : 'text-white/40'}`}>
                    {act.act}
                  </span>
                  <span className="text-xs font-display uppercase tracking-tight block truncate mt-0.5">
                    {act.title}
                  </span>
                  {isSelected && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F27D26]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Pitch Body Display */}
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <div className="text-[#F27D26] font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span>{currentAct.act}</span>
                  <span>•</span>
                  <span>{currentAct.title}</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-black font-display uppercase text-white tracking-tight">
                  "{currentAct.hook}"
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#E5E5E5]/80 leading-relaxed font-normal">
                {currentAct.body.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {/* Punchline Callout Box */}
              <div className="p-4 bg-[#F27D26]/10 border-l-4 border-[#F27D26] text-xs sm:text-sm font-mono text-white flex items-start gap-3">
                <Zap className="w-5 h-5 text-[#F27D26] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-[#F27D26] uppercase font-bold tracking-widest block mb-0.5">
                    SOVEREIGN TRUTH:
                  </span>
                  <p className="font-semibold">{currentAct.callout}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Act Actions & Step Navigation */}
            <div className="lg:col-span-4 bg-neutral-950 border border-white/10 p-6 space-y-6 flex flex-col justify-between h-full">
              <div className="space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#E5E5E5]/50 block">
                  Pitch Progression
                </span>
                <div className="space-y-2">
                  {PITCH_ACTS.map((act, idx) => (
                    <button
                      key={act.act}
                      onClick={() => setActiveActIndex(idx)}
                      className={`w-full p-2.5 text-left text-xs font-mono flex items-center justify-between border transition-all cursor-pointer ${
                        activeActIndex === idx
                          ? 'bg-[#F27D26]/10 border-[#F27D26] text-white font-bold'
                          : 'bg-black/40 border-white/5 text-[#E5E5E5]/50 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{act.act}: {act.title}</span>
                      {activeActIndex === idx ? (
                        <ArrowRight className="w-3.5 h-3.5 text-[#F27D26] shrink-0" />
                      ) : (
                        <span className="text-[9px] text-[#E5E5E5]/30">{idx + 1}/5</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Instant Call to Action */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  onClick={onCheckout}
                  className="w-full py-3 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#F27D26]/20 transition-all cursor-pointer active:scale-98"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Synchronise Time Now — $27</span>
                </button>

                {onApplyAngle && (
                  <button
                    onClick={() => onApplyAngle('dragon9-salesman')}
                    className={`w-full py-2.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                      activeAngle === 'dragon9-salesman'
                        ? 'bg-white/10 border-white/40 text-white font-bold'
                        : 'bg-transparent border-white/15 text-[#E5E5E5]/60 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {activeAngle === 'dragon9-salesman'
                      ? '✓ Storefront in Salesman Pitch Mode'
                      : '⚡ Switch Storefront To Salesman Angle'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Live Desynchronization Calculator */}
        <div className="bg-gradient-to-b from-neutral-950 to-black border border-white/15 p-6 sm:p-10 shadow-2xl">
          <div className="max-w-3xl mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-white/5 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-[#F27D26]">
              <Clock className="w-3 h-3 text-[#F27D26]" />
              <span>The Cost of Desynchronization</span>
            </div>
            <h3 className="text-xl sm:text-3xl font-black font-display uppercase tracking-tight text-white">
              The Annual Railroad Tax Calculator
            </h3>
            <p className="text-xs sm:text-sm text-[#E5E5E5]/70 font-mono leading-relaxed">
              Slide to see how many hours of your life are leaking directly into the 1884 industrial 60-minute cage:
            </p>
          </div>

          {/* Slider Control */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#E5E5E5]/60 uppercase tracking-wider">
                Average Daily Hours Sitting At Desk:
              </span>
              <span className="text-[#F27D26] font-bold text-base sm:text-lg">
                {dailyHours} Hours / Day
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={14}
              step={1}
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
              className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#F27D26]"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#E5E5E5]/40">
              <span>4 Hours (Part-Time Creator)</span>
              <span>8 Hours (Full-Time Operator)</span>
              <span>14 Hours (Deep-Work Founder)</span>
            </div>
          </div>

          {/* Calculated Output Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/10">
            <div className="p-4 bg-neutral-900/60 border border-white/10">
              <span className="text-[10px] font-mono text-[#E5E5E5]/40 uppercase tracking-widest block">
                Daily Neural Friction
              </span>
              <span className="text-2xl sm:text-3xl font-black font-display text-white block mt-1">
                {minutesWastedDaily} <span className="text-xs font-mono text-[#E5E5E5]/50">MIN / DAY</span>
              </span>
              <span className="text-[10px] font-mono text-[#E5E5E5]/60 block mt-1">
                Post-Apex fatigue minutes wasted daily.
              </span>
            </div>

            <div className="p-4 bg-neutral-900/60 border border-white/10">
              <span className="text-[10px] font-mono text-[#E5E5E5]/40 uppercase tracking-widest block">
                Annual Time Leaked
              </span>
              <span className="text-2xl sm:text-3xl font-black font-display text-rose-400 block mt-1">
                {hoursWastedAnnually} <span className="text-xs font-mono text-rose-300">HOURS</span>
              </span>
              <span className="text-[10px] font-mono text-[#E5E5E5]/60 block mt-1">
                Equal to <strong>{daysLostAnnually} full 24-hour days</strong> lost each year.
              </span>
            </div>

            <div className="p-4 bg-neutral-900/60 border border-white/10">
              <span className="text-[10px] font-mono text-[#E5E5E5]/40 uppercase tracking-widest block">
                Sovereign Capital Reclaimed
              </span>
              <span className="text-2xl sm:text-3xl font-black font-display text-[#F27D26] block mt-1">
                ${reclaimedDollarValue.toLocaleString()}
              </span>
              <span className="text-[10px] font-mono text-[#E5E5E5]/60 block mt-1">
                At modest $100/hour creative leverage.
              </span>
            </div>

            <div className="p-4 bg-neutral-900/60 border border-white/10">
              <span className="text-[10px] font-mono text-[#E5E5E5]/40 uppercase tracking-widest block">
                Dragon 9 Leverage ROI
              </span>
              <span className="text-2xl sm:text-3xl font-black font-display text-emerald-400 block mt-1">
                {roiMultiplier}x
              </span>
              <span className="text-[10px] font-mono text-[#E5E5E5]/60 block mt-1">
                Against the $27 one-time investment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
