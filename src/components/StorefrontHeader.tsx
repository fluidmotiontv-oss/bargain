import { useId } from 'react';
import { Sparkles, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

interface StorefrontHeaderProps {
  onCheckout: () => void;
  onScrollTo: (elementId: string) => void;
}

export default function StorefrontHeader({ onCheckout, onScrollTo }: StorefrontHeaderProps) {
  const uniqueId = useId();

  return (
    <header className="w-full bg-[#050505]/90 border-b border-white/10 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => onScrollTo('hero')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-[#F27D26] p-0.5 flex items-center justify-center shadow-lg shadow-[#F27D26]/20">
            <div className="w-full h-full bg-[#050505] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#F27D26] group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-black tracking-[0.2em] sm:tracking-[0.28em] text-[#F27D26] font-display uppercase">
                DRAGON9 / SOVEREIGN
              </span>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-white/10 text-white border border-white/20 uppercase tracking-widest">
                D9
              </span>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#E5E5E5]/60 block font-semibold">
              THE BEST TIME YOU WILL FOREVER SPEND
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-[10px] uppercase font-bold tracking-[0.2em] text-[#E5E5E5]/70">
          <button
            onClick={() => onScrollTo('dragon9-salesman')}
            className="text-[#F27D26] hover:text-[#ff8e38] transition-colors flex items-center gap-1 font-black"
          >
            <span>Dragon 9 Pitch</span>
          </button>
          <button
            onClick={() => onScrollTo('clock-section')}
            className="hover:text-[#F27D26] transition-colors"
          >
            The Clock
          </button>
          <button
            onClick={() => onScrollTo('manifesto-section')}
            className="hover:text-[#F27D26] transition-colors"
          >
            The 90/9/1 Split
          </button>
          <button
            onClick={() => onScrollTo('modules-section')}
            className="hover:text-[#F27D26] transition-colors"
          >
            The Modules
          </button>
          <button
            onClick={() => onScrollTo('lotus-healer')}
            className="hover:text-[#F27D26] transition-colors flex items-center gap-1"
          >
            <span>Lotus Healer</span>
          </button>
          <a
            href="/healer/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F27D26] transition-colors flex items-center gap-1 text-[9px] px-1.5 py-0.5 border border-[#F27D26]/40 text-[#F27D26] bg-[#F27D26]/5 rounded-sm"
            title="Launch standalone D9 Enigma Healer in a new tab"
          >
            <span>/healer</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
          <button
            onClick={() => onScrollTo('faq-section')}
            className="hover:text-[#F27D26] transition-colors"
          >
            FAQ
          </button>
        </nav>

        {/* Header CTA */}
        <div className="flex items-center gap-4">
          <div className="hidden xl:inline-flex items-center gap-1.5 px-2 py-0.5 border border-[#F27D26]/40 bg-[#F27D26]/10 text-[9px] font-mono text-[#F27D26] uppercase">
            <span>🎁 Horizon Engine: Free ($0)</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#E5E5E5]/60">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>30-Day Guarantee</span>
          </div>

          <button
            id={`header-checkout-btn-${uniqueId}`}
            onClick={onCheckout}
            className="px-5 py-2.5 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-black uppercase tracking-[0.1em] text-xs flex items-center gap-2 transition-all shadow-lg shadow-[#F27D26]/20 active:scale-95 cursor-pointer"
          >
            <span>Get Access — $27</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
