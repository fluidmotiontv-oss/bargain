import { useId } from 'react';
import { LandingCopy } from '../types';
import { Check, ShieldCheck, ArrowRight, Lock, Zap } from 'lucide-react';

interface PricingSectionProps {
  copy: LandingCopy['pricing'];
  onCheckout: () => void;
  stripeUrl: string;
  isEditMode: boolean;
  onUpdateCopy?: (updated: Partial<LandingCopy['pricing']>) => void;
}

export default function PricingSection({
  copy,
  onCheckout,
  stripeUrl,
  isEditMode,
  onUpdateCopy,
}: PricingSectionProps) {
  const uniqueId = useId();

  return (
    <section id="pricing-section" className="py-24 bg-[#050505] border-t border-white/10 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#F27D26]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-[#F27D26]/40 text-[#F27D26] text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
            <span>{copy.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.04em] font-display text-[#E5E5E5]">
            {copy.title}
          </h2>

          <p className="text-sm sm:text-base font-mono uppercase tracking-wider text-[#E5E5E5]/60 max-w-xl mx-auto text-xs">
            {copy.subtitle}
          </p>
        </div>

        {/* Pricing Card */}
        <div className="bg-black border-2 border-white/20 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Top highlight ribbon */}
          <div className="absolute top-0 right-0 bg-[#F27D26] text-black text-[10px] font-mono font-black px-4 py-1 shadow-md uppercase tracking-[0.2em]">
            Sovereign Access
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Price Column */}
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0 lg:pr-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 text-[#F27D26] text-[10px] font-mono font-bold uppercase tracking-wider border border-white/10">
                <Zap className="w-3.5 h-3.5 text-[#F27D26]" />
                Special Release Tier
              </div>

              <div>
                <div className="flex items-baseline justify-center lg:justify-start gap-2.5">
                  <span className="text-5xl sm:text-6xl font-black font-mono text-white tracking-tight">
                    ${copy.salePrice}
                  </span>
                  <span className="text-xl font-mono text-white/40 line-through">
                    ${copy.regularPrice}
                  </span>
                  <span className="text-xs font-mono font-bold uppercase text-[#F27D26]">
                    USD
                  </span>
                </div>
                <p className="text-xs text-[#E5E5E5]/60 mt-1 font-mono uppercase tracking-wider text-[10px]">
                  One-time payment • Zero recurring fees
                </p>
              </div>

              <div className="pt-2">
                <button
                  id={`pricing-checkout-btn-${uniqueId}`}
                  onClick={onCheckout}
                  className="w-full py-4 px-6 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-black uppercase tracking-[0.1em] text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-[#F27D26]/20 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  <span>{copy.ctaText}</span>
                  <ArrowRight className="w-4 h-4 text-black stroke-[3]" />
                </button>
              </div>

              <div className="space-y-1.5 pt-2 text-[10px] text-[#E5E5E5]/60 font-mono uppercase tracking-wider">
                <div className="flex items-center justify-center lg:justify-start gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Stripe 256-Bit Encrypted</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>30-Day Sovereign Guarantee</span>
                </div>
              </div>
            </div>

            {/* Included Deliverables Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[10px] font-mono font-bold text-[#F27D26] uppercase tracking-[0.25em]">
                INCLUDED IN THE SOVEREIGN TOOLKIT:
              </div>

              {/* Special Horizon Engine Hero Giveaway Banner */}
              <div className="p-3.5 bg-neutral-950 border border-[#F27D26]/40 flex items-start gap-3">
                <div className="w-5 h-5 bg-[#F27D26] text-black flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-black">
                  ★
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase text-white font-display">
                      The Horizon Engine (Included Free)
                    </span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 bg-[#F27D26] text-black uppercase">
                      $0 Giveaway
                    </span>
                  </div>
                  <p className="text-[11px] text-[#E5E5E5]/75 font-mono leading-relaxed">
                    Looks expensive, and we are too busy right now to run a separate sales pipeline — so it's unlocked 100% free.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {copy.includedChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-[#E5E5E5]/90">
                    <div className="w-4 h-4 bg-[#F27D26] text-black flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="leading-normal font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Banner */}
        <div className="mt-8 p-6 bg-black border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 bg-white/5 text-[#F27D26] flex items-center justify-center flex-shrink-0 border border-white/10">
              <ShieldCheck className="w-5 h-5 text-[#F27D26]" />
            </div>
            <div>
              <div className="text-xs font-black uppercase text-white tracking-wider">
                The 30-Day Sovereign Emancipation Guarantee
              </div>
              <p className="text-xs text-[#E5E5E5]/60 mt-0.5">
                {copy.guaranteeSummary}
              </p>
            </div>
          </div>

          <button
            onClick={onCheckout}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-colors border border-white/10 cursor-pointer"
          >
            Claim For $27
          </button>
        </div>
      </div>
    </section>
  );
}
