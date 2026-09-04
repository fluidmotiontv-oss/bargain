import { useState, useId } from 'react';
import { FaqItem } from '../types';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FaqSectionProps {
  badge: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
  isEditMode: boolean;
}

export default function FaqSection({
  badge,
  title,
  subtitle,
  items,
  isEditMode,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const uniqueId = useId();

  const categories = ['All', 'System', 'Compatibility', 'Access', 'Guarantee'];

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter((item) => item.category === activeCategory);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq-section" className="py-24 bg-[#050505] border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-[#F27D26]/40 text-[#F27D26] text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
            <HelpCircle className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[-0.04em] font-display text-[#E5E5E5]">
            {title}
          </h2>

          <p className="text-sm sm:text-base font-mono uppercase tracking-wider text-[#E5E5E5]/60 max-w-xl mx-auto text-xs">
            {subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#F27D26] text-black shadow-sm'
                  : 'bg-white/5 text-[#E5E5E5]/60 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}-${uniqueId}`}
                className="bg-black border border-white/15 overflow-hidden transition-colors hover:border-[#F27D26]/60"
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-black uppercase tracking-tight text-white font-display">
                    {item.question}
                  </span>
                  <div className="p-1 bg-white/5 text-[#F27D26] flex-shrink-0 border border-white/10">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#E5E5E5]/75 leading-relaxed border-t border-white/10 bg-white/[0.02]">
                    <p>{item.answer}</p>
                    <div className="mt-3 flex items-center gap-2 text-[9px] font-mono uppercase text-[#F27D26] tracking-wider font-bold">
                      <span>Category: {item.category}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
