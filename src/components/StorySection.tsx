import { useId } from 'react';
import { LandingCopy } from '../types';
import { Compass, Sparkles, Flame, CheckCircle } from 'lucide-react';

interface StorySectionProps {
  copy: LandingCopy['manifesto'];
  onUpdateCopy?: (updated: Partial<LandingCopy['manifesto']>) => void;
  isEditMode: boolean;
}

export default function StorySection({
  copy,
  onUpdateCopy,
  isEditMode,
}: StorySectionProps) {
  const uniqueId = useId();

  return (
    <section id="manifesto-section" className="py-24 bg-[#050505] border-t border-white/10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-[#F27D26]/40 text-[#F27D26] text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
            <Compass className="w-3.5 h-3.5 text-[#F27D26]" />
            {isEditMode ? (
              <input
                type="text"
                value={copy.badge}
                onChange={(e) => onUpdateCopy?.({ badge: e.target.value })}
                className="bg-neutral-800 px-2 py-0.5 text-[#F27D26]"
              />
            ) : (
              <span>{copy.badge}</span>
            )}
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.04em] font-display text-[#E5E5E5]">
            {isEditMode ? (
              <input
                type="text"
                value={copy.title}
                onChange={(e) => onUpdateCopy?.({ title: e.target.value })}
                className="w-full bg-neutral-900 p-2 text-center text-[#E5E5E5]"
              />
            ) : (
              copy.title
            )}
          </h2>

          <p className="text-sm sm:text-base text-[#E5E5E5]/70 max-w-2xl mx-auto uppercase tracking-wider font-mono text-xs">
            {isEditMode ? (
              <input
                type="text"
                value={copy.subtitle}
                onChange={(e) => onUpdateCopy?.({ subtitle: e.target.value })}
                className="w-full bg-neutral-900 p-2 text-center text-[#E5E5E5]"
              />
            ) : (
              copy.subtitle
            )}
          </p>
        </div>

        {/* Narrative Paragraphs */}
        <div className="space-y-4 text-sm sm:text-base text-[#E5E5E5]/80 leading-relaxed max-w-3xl mx-auto">
          {copy.paragraphs.map((p, idx) => (
            <div key={idx} className="p-5 sm:p-6 bg-white/[0.03] border border-white/10">
              {isEditMode ? (
                <textarea
                  rows={3}
                  value={p}
                  onChange={(e) => {
                    const newParagraphs = [...copy.paragraphs];
                    newParagraphs[idx] = e.target.value;
                    onUpdateCopy?.({ paragraphs: newParagraphs });
                  }}
                  className="w-full bg-neutral-950 p-2 text-[#E5E5E5] border border-[#F27D26]"
                />
              ) : (
                <p>{p}</p>
              )}
            </div>
          ))}
        </div>

        {/* Pull Quote */}
        <div className="my-14 p-8 sm:p-10 bg-black border-l-4 border-l-[#F27D26] border-y border-r border-white/10 text-center relative overflow-hidden">
          <p className="text-lg sm:text-2xl font-black text-white uppercase tracking-tight max-w-2xl mx-auto leading-snug font-display">
            "{copy.quote}"
          </p>
          <div className="mt-4 text-[10px] font-mono uppercase tracking-[0.3em] text-[#F27D26] font-bold">
            — {copy.quoteAuthor}
          </div>
        </div>

        {/* The 90/9/1 Split Architecture */}
        <div className="mt-16 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black uppercase font-display text-[#E5E5E5] flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-[#F27D26]" />
              {copy.splitHeading}
            </h3>
            <p className="text-xs font-mono uppercase tracking-wider text-[#E5E5E5]/60 max-w-xl mx-auto">
              {copy.splitDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {copy.splitMetrics.map((metric, idx) => (
              <div 
                key={idx}
                id={`split-metric-${idx}-${uniqueId}`}
                className="p-6 sm:p-8 bg-black border border-white/10 hover:border-[#F27D26]/50 transition-colors space-y-3 relative overflow-hidden group"
              >
                <div className="text-[10px] font-mono font-bold text-[#F27D26] uppercase tracking-[0.25em]">
                  {metric.label}
                </div>
                <div className="text-4xl sm:text-5xl font-black font-mono text-white group-hover:text-[#F27D26] transition-colors">
                  {metric.value}
                </div>
                <p className="text-xs text-[#E5E5E5]/60 leading-relaxed font-sans">
                  {metric.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
