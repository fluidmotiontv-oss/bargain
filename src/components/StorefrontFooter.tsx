import { Sparkles, Terminal } from 'lucide-react';

interface StorefrontFooterProps {
  tagline: string;
  legal: string;
  onOpenStudio: () => void;
}

export default function StorefrontFooter({
  tagline,
  legal,
  onOpenStudio,
}: StorefrontFooterProps) {
  return (
    <footer className="py-16 bg-[#050505] border-t border-white/10 text-[#E5E5E5]/50 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black border border-[#F27D26]/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#F27D26]" />
            </div>
            <div>
              <span className="text-sm font-black text-white font-display uppercase tracking-tight">
                THE SOVEREIGN TOOLKIT
              </span>
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#F27D26] font-bold">
                The best time you will forever spend
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-[#E5E5E5]/60 text-xs font-mono">
            <button
              onClick={() => {
                const el = document.getElementById('lotus-healer');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#F27D26] transition-colors cursor-pointer uppercase tracking-wider text-[11px]"
            >
              Lotus Piano & Healer
            </button>
            <button
              onClick={onOpenStudio}
              className="hover:text-[#F27D26] transition-colors flex items-center gap-1.5 cursor-pointer uppercase tracking-wider text-[11px] font-bold"
            >
              <Terminal className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Copywriting Studio & AI</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#E5E5E5]/40 text-[10px] font-mono uppercase tracking-wider">
          <p>{tagline}</p>
          <p>{legal}</p>
        </div>
      </div>
    </footer>
  );
}
