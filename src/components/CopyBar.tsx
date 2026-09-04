import { useId } from 'react';
import { CopyAngle } from '../types';
import { COPY_ANGLES } from '../data/copyPresets';
import { Sparkles, Sliders, CheckCircle2 } from 'lucide-react';

interface CopyBarProps {
  activeAngle: CopyAngle;
  onSelectAngle: (angle: CopyAngle) => void;
  onOpenStudio: () => void;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  stripeUrl: string;
}

export default function CopyBar({
  activeAngle,
  onSelectAngle,
  onOpenStudio,
  isEditMode,
  onToggleEditMode,
  stripeUrl,
}: CopyBarProps) {
  const uniqueId = useId();

  return (
    <aside aria-label="Copywriting and Storefront Controls" className="sticky top-0 z-50 w-full bg-[#050505] border-b border-white/10 px-4 py-2">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left: Brand Angle Selector */}
        <div className="flex items-center gap-2 overflow-x-auto py-0.5">
          <span className="font-mono text-[10px] text-[#F27D26] uppercase tracking-[0.2em] font-bold flex items-center gap-1.5 whitespace-nowrap">
            <Sliders className="w-3 h-3 text-[#F27D26]" />
            Angle:
          </span>

          <div className="flex items-center gap-1.5">
            {COPY_ANGLES.map((angle) => {
              const isSelected = activeAngle === angle.id;
              return (
                <button
                  key={angle.id}
                  id={`angle-btn-${angle.id}-${uniqueId}`}
                  onClick={() => onSelectAngle(angle.id)}
                  className={`px-3 py-1 font-bold transition-all whitespace-nowrap text-[10px] uppercase tracking-wider ${
                    isSelected
                      ? 'bg-[#F27D26] text-black shadow-sm'
                      : 'bg-white/5 text-[#E5E5E5]/70 hover:text-[#E5E5E5] hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {angle.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Studio & Edit Actions */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Direct edit toggle */}
          <button
            id={`toggle-direct-edit-${uniqueId}`}
            onClick={onToggleEditMode}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider border transition-colors flex items-center gap-1.5 ${
              isEditMode
                ? 'bg-[#F27D26]/20 text-[#F27D26] border-[#F27D26]'
                : 'bg-white/5 text-[#E5E5E5]/70 border-white/10 hover:bg-white/10'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isEditMode ? 'bg-[#F27D26] animate-ping' : 'bg-white/40'}`} />
            {isEditMode ? 'Edit Active' : 'Edit In-Place'}
          </button>

          {/* Stripe status pill */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-[#E5E5E5]/70 uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3 text-[#F27D26]" />
            <span>Stripe $27</span>
          </div>

          {/* Open Studio Modal */}
          <button
            id={`open-studio-btn-${uniqueId}`}
            onClick={onOpenStudio}
            className="px-3.5 py-1 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-black text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            Studio & Deck
          </button>
        </div>
      </div>
    </aside>
  );
}
