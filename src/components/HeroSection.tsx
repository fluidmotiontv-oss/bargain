import { useState, useId } from 'react';
import { LandingCopy } from '../types';
import D9Clock from './D9Clock';
import HorizonEngineHeroCard from './HorizonEngineHeroCard';
import HorizonEngineModal from './HorizonEngineModal';
import { ArrowRight, ShieldCheck, Sparkles, Zap, Lock } from 'lucide-react';

interface HeroSectionProps {
  copy: LandingCopy['hero'];
  onUpdateHeroCopy?: (updated: Partial<LandingCopy['hero']>) => void;
  isEditMode: boolean;
  onCheckout: () => void;
  onScrollToClock: () => void;
  onScrollToSalesman?: () => void;
}

export default function HeroSection({
  copy,
  onUpdateHeroCopy,
  isEditMode,
  onCheckout,
  onScrollToClock,
  onScrollToSalesman,
}: HeroSectionProps) {
  const uniqueId = useId();
  const [isHorizonModalOpen, setIsHorizonModalOpen] = useState(false);

  return (
    <section id="hero" className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-[#050505] border-b border-white/10">
      {/* Concentric radar rings from Bold Typography design */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#F27D26]/10 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border border-[#F27D26]/15 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] border border-[#F27D26]/20 rounded-full pointer-events-none" />

      {/* Subtle radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#F27D26]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bold Typography & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Eyebrow Badge & Tagline */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/60 border border-[#F27D26]/30 text-[#F27D26] text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
                {isEditMode ? (
                  <input
                    type="text"
                    value={copy.badge}
                    onChange={(e) => onUpdateHeroCopy?.({ badge: e.target.value })}
                    className="bg-neutral-800 px-2 py-0.5 text-[#F27D26] outline-none w-full"
                  />
                ) : (
                  <span>{copy.badge}</span>
                )}
              </div>
              <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#E5E5E5]/70 border-l border-white/20 pl-3">
                The Best Time You Will Forever Spend
              </span>
            </div>

            {/* Main Bold Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black tracking-[-0.04em] text-[#E5E5E5] font-display leading-[0.88] uppercase">
              {isEditMode ? (
                <textarea
                  rows={2}
                  value={copy.headline}
                  onChange={(e) => onUpdateHeroCopy?.({ headline: e.target.value })}
                  className="w-full bg-neutral-900 p-2 rounded text-neutral-100 border border-[#F27D26]"
                />
              ) : (
                <>
                  {copy.headline}{' '}
                  <span className="text-[#F27D26] block">
                    {copy.headlineHighlight}
                  </span>
                </>
              )}
            </h1>

            {/* Subheadline */}
            <div className="text-base sm:text-lg text-[#E5E5E5]/80 font-normal leading-relaxed max-w-2xl">
              {isEditMode ? (
                <textarea
                  rows={3}
                  value={copy.subheadline}
                  onChange={(e) => onUpdateHeroCopy?.({ subheadline: e.target.value })}
                  className="w-full bg-neutral-900 p-2 rounded text-neutral-200 border border-[#F27D26]"
                />
              ) : (
                <p>{copy.subheadline}</p>
              )}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                id={`hero-primary-cta-${uniqueId}`}
                onClick={onCheckout}
                className="px-8 py-4 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-black uppercase tracking-[0.1em] text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-[#F27D26]/20 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 text-black stroke-[3]" />
              </button>

              <button
                id={`hero-salesman-cta-${uniqueId}`}
                onClick={onScrollToSalesman || onScrollToClock}
                className="px-5 py-4 bg-[#F27D26]/10 hover:bg-[#F27D26]/20 text-[#F27D26] font-bold uppercase tracking-[0.1em] text-xs sm:text-sm border border-[#F27D26]/40 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#F27D26]/10 hover:border-[#F27D26]"
              >
                <Sparkles className="w-4 h-4 text-[#F27D26]" />
                <span>Dragon 9 Pitch</span>
              </button>

              <button
                id={`hero-secondary-cta-${uniqueId}`}
                onClick={onScrollToClock}
                className="px-5 py-4 bg-white/5 hover:bg-white/10 text-[#E5E5E5] font-bold uppercase tracking-[0.1em] text-xs sm:text-sm border border-white/10 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[#F27D26]" />
                <span>The Clock</span>
              </button>
            </div>

            {/* Proof & Assurance Badges */}
            <div className="pt-3 flex flex-wrap items-center gap-y-2 gap-x-6 text-[10px] uppercase font-mono tracking-wider text-[#E5E5E5]/60">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Stripe Verified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>30-Day Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#F27D26]">⚡</span>
                <span>Instant Digital Delivery</span>
              </div>
            </div>

            {/* Subtle Hero Product: The Horizon Engine */}
            <div className="pt-3">
              <HorizonEngineHeroCard
                onOpenPreview={() => setIsHorizonModalOpen(true)}
                onClaim={onCheckout}
              />
            </div>
          </div>

          {/* Right Column: Embedded Live D9 Clock Dial */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Subtle visual badge above clock */}
              <div className="absolute -top-3 left-4 z-20 px-3 py-1 bg-[#F27D26] text-black text-[10px] font-mono font-black tracking-[0.2em] uppercase shadow-md flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
                D9 54-Min Engine
              </div>
              <D9Clock onExploreApex={onScrollToClock} />
            </div>
          </div>
        </div>

        {/* High-Impact Stat & Quick-Access Banner from Bold Typography theme */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 border border-white/10 bg-black/40 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-center">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#F27D26] mb-2 font-bold">
              The Clock (D9)
            </span>
            <div className="text-3xl sm:text-4xl font-extralight font-mono text-[#E5E5E5] flex items-baseline gap-2">
              54:00 <span className="text-xs font-mono font-bold text-[#F27D26] tracking-widest uppercase">ULTRADIAN</span>
            </div>
            <span className="text-[11px] text-[#E5E5E5]/60 mt-1">
              Aligned with biological focus curves, eliminating 3pm fatigue.
            </span>
          </div>

          <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-center">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#F27D26] mb-2 font-bold">
              Subtle Hero Product
            </span>
            <div className="text-base sm:text-lg font-bold uppercase tracking-wide text-[#E5E5E5] flex items-center gap-2">
              <span>Horizon Engine</span>
              <span className="text-[10px] px-2 py-0.5 bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/40 font-mono">
                $0 Free
              </span>
            </div>
            <span className="text-[11px] text-[#E5E5E5]/60 mt-1">
              Looks expensive & we're too busy right now • Unlocked complimentary
            </span>
          </div>

          <div className="md:col-span-4 p-6 sm:p-8 bg-[#F27D26] text-black flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                The Toolkit
              </span>
              <span className="text-3xl font-black font-mono tracking-tight">
                $27.00
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="bg-black hover:bg-neutral-900 text-[#F27D26] font-black px-5 py-3 text-xs uppercase tracking-[0.15em] transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Get Instant Access
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Horizon Engine Modal */}
      <HorizonEngineModal
        isOpen={isHorizonModalOpen}
        onClose={() => setIsHorizonModalOpen(false)}
        onCheckout={onCheckout}
      />
    </section>
  );
}
