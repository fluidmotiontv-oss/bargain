import { useState, useId } from 'react';
import { FeatureModule } from '../types';
import { Clock, Calendar, Zap, RefreshCw, LayoutDashboard, BookOpen, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface ModulesGridProps {
  badge: string;
  title: string;
  subtitle: string;
  items: FeatureModule[];
  isEditMode: boolean;
  onUpdateItems?: (updated: FeatureModule[]) => void;
}

export default function ModulesGrid({
  badge,
  title,
  subtitle,
  items,
  isEditMode,
  onUpdateItems,
}: ModulesGridProps) {
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const uniqueId = useId();

  const getModuleIcon = (id: string) => {
    switch (id) {
      case 'd9-clock': return <Clock className="w-5 h-5 text-amber-400" />;
      case 'sovereign-calendar': return <Calendar className="w-5 h-5 text-cyan-400" />;
      case 'apex-ritual': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'time-converter': return <RefreshCw className="w-5 h-5 text-emerald-400" />;
      case 'operator-dashboard': return <LayoutDashboard className="w-5 h-5 text-indigo-400" />;
      case 'sovereign-papers': return <BookOpen className="w-5 h-5 text-rose-400" />;
      default: return <Clock className="w-5 h-5 text-amber-400" />;
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  return (
    <section id="modules-section" className="py-24 bg-[#050505] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-[#F27D26]/40 text-[#F27D26] text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
            <span>{badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[-0.04em] font-display text-[#E5E5E5]">
            {title}
          </h2>
          <p className="text-sm sm:text-base font-mono uppercase tracking-wider text-[#E5E5E5]/60 max-w-2xl mx-auto text-xs">
            {subtitle}
          </p>
        </div>

        {/* Core Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((module) => {
            const isExpanded = expandedModule === module.id;
            return (
              <div
                key={module.id}
                id={`module-card-${module.id}-${uniqueId}`}
                className="bg-black border border-white/15 p-7 flex flex-col justify-between hover:border-[#F27D26] transition-all group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center">
                      {getModuleIcon(module.id)}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#F27D26]">
                        {module.number}
                      </span>
                      <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
                        {module.tag}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-black uppercase tracking-tight text-[#E5E5E5] mb-2 group-hover:text-[#F27D26] transition-colors font-display">
                    {module.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-[#E5E5E5]/70 leading-relaxed mb-5 font-sans">
                    {module.summary}
                  </p>

                  {/* Primary Key Benefit */}
                  <div className="p-3.5 bg-white/[0.03] border-l-2 border-l-[#F27D26] border-y border-r border-white/10 mb-5">
                    <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#F27D26] font-bold block mb-1">
                      SOVEREIGN OUTCOME:
                    </span>
                    <p className="text-xs text-[#E5E5E5] font-medium leading-normal">
                      {module.benefit}
                    </p>
                  </div>
                </div>

                {/* Deliverables Accordion */}
                <div className="pt-3 border-t border-white/10">
                  <button
                    onClick={() => toggleExpand(module.id)}
                    className="w-full flex items-center justify-between text-xs text-[#E5E5E5]/60 hover:text-white py-1 transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[10px] uppercase font-bold tracking-wider">
                      {isExpanded ? 'Hide Included Assets' : `View Included Assets (${module.deliverables.length})`}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 text-[#F27D26]" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-white/50" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-2">
                      {module.deliverables.map((deliv, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-[#E5E5E5]/80 font-mono">
                          <Check className="w-3.5 h-3.5 text-[#F27D26] flex-shrink-0" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
