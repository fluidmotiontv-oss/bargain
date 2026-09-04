import { useId } from 'react';
import { Compass, Sparkles, Zap, ArrowUpRight, ShieldAlert, Cpu } from 'lucide-react';

interface HorizonEngineHeroCardProps {
  onOpenPreview: () => void;
  onClaim: () => void;
}

export default function HorizonEngineHeroCard({
  onOpenPreview,
  onClaim,
}: HorizonEngineHeroCardProps) {
  const uniqueId = useId();

  return (
    <div className="relative group bg-[#090909] border border-white/15 hover:border-[#F27D26]/50 transition-all p-5 sm:p-6 shadow-2xl overflow-hidden text-left">
      {/* Subtle background radar grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#F27D26_1px,transparent_1px)] [background-size:16px_16px]" 
        aria-hidden="true" 
      />

      {/* Ambient subtle glow */}
      <div 
        className="absolute top-0 right-0 w-48 h-48 bg-[#F27D26]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#F27D26]/15 transition-all" 
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-4">
        {/* Eyebrow / Positioning Tags */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F27D26] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F27D26]" />
            </span>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#F27D26]">
              Subtle Hero Product • Complimentary
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-[#E5E5E5]/70">
            <span className="line-through text-white/30">$297</span>
            <span className="text-[#F27D26] font-bold">$0 Free</span>
          </div>
        </div>

        {/* Title and Transparent Premise */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#F27D26]" />
              <h3 className="text-xl sm:text-2xl font-black font-display uppercase tracking-tight text-white">
                The Horizon Engine
              </h3>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#E5E5E5]/40 hidden sm:inline-block">
              BUILD 2.4-AUTONOMOUS
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#E5E5E5]/80 font-normal leading-relaxed">
            <strong className="text-white font-semibold">"It looks expensive, and we are too busy right now to sell it."</strong>{' '}
            Engineered as a high-ticket autonomous trajectory pacing instrument. Rather than running a complicated enterprise sales pipeline, we are unlocking and giving away the complete engine free with the Sovereign Toolkit.
          </p>
        </div>

        {/* Live Micro-Telemetry Indicators */}
        <div className="grid grid-cols-3 gap-2.5 py-1 text-[10px] font-mono">
          <div className="p-2.5 bg-black/60 border border-white/10">
            <div className="text-[#E5E5E5]/50 uppercase tracking-widest text-[9px] flex items-center gap-1">
              <Cpu className="w-3 h-3 text-[#F27D26]" />
              Horizon Depth
            </div>
            <div className="text-white font-bold text-xs mt-0.5">9 Cyclical Arcs</div>
          </div>

          <div className="p-2.5 bg-black/60 border border-white/10">
            <div className="text-[#E5E5E5]/50 uppercase tracking-widest text-[9px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F27D26]" />
              Cognitive Drag
            </div>
            <div className="text-[#F27D26] font-bold text-xs mt-0.5">0.00% Zero-Loss</div>
          </div>

          <div className="p-2.5 bg-black/60 border border-white/10">
            <div className="text-[#E5E5E5]/50 uppercase tracking-widest text-[9px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#F27D26]" />
              Availability
            </div>
            <div className="text-white font-bold text-xs mt-0.5">100% Unlocked</div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            id={`open-horizon-preview-${uniqueId}`}
            onClick={onOpenPreview}
            className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/15 text-[#E5E5E5] text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer group-hover:border-[#F27D26]/40"
          >
            <Compass className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Launch Interactive Engine</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
          </button>

          <button
            id={`claim-horizon-engine-${uniqueId}`}
            onClick={onClaim}
            className="py-3 px-5 bg-[#F27D26] hover:bg-[#ff8e38] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <span>Included Free ($0)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
