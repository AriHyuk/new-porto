'use client';

import { useMemo, useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import type { Experience } from '@/constants/about';

interface ExperienceTabProps {
  experiences: Experience[];
}

const INITIAL_VISIBLE = 5;

const getItemKey = (item: Experience, index: number): string =>
  `${item.company}-${item.period}-${item.role}-${index}`;

export default function ExperienceTab({ experiences }: ExperienceTabProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [showAll, setShowAll] = useState(false);
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const filters = useMemo(() => {
    if (!experiences) return ['All'];
    const types = new Set(experiences.filter((e) => e.type).map((e) => e.type));
    return ['All', ...Array.from(types)].sort();
  }, [experiences]);

  const filteredExperiences = useMemo(() => {
    if (!experiences) return [];
    return activeFilter === 'All'
      ? experiences
      : experiences.filter((e) => e.type === activeFilter);
  }, [experiences, activeFilter]);

  if (!experiences || experiences.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 font-medium">
        No experience data found.
      </div>
    );
  }

  const visibleExperiences = showAll
    ? filteredExperiences
    : filteredExperiences.slice(0, INITIAL_VISIBLE);
  const hiddenCount = Math.max(0, filteredExperiences.length - INITIAL_VISIBLE);

  const isRowExpanded = (item: Experience, index: number): boolean => {
    const key = getItemKey(item, index);
    return expandedMap[key] ?? index === 0;
  };

  const allVisibleExpanded =
    visibleExperiences.length > 0 &&
    visibleExperiences.every((item, idx) => isRowExpanded(item, idx));

  const handleSelectFilter = (filter: string) => {
    setActiveFilter(filter);
    setShowAll(false);
    setExpandedMap({});
  };

  const handleToggleRow = (item: Experience, index: number) => {
    const key = getItemKey(item, index);
    const current = expandedMap[key] ?? index === 0;
    setExpandedMap((prev) => ({ ...prev, [key]: !current }));
  };

  const handleToggleAllVisible = () => {
    const targetState = !allVisibleExpanded;
    const next: Record<string, boolean> = { ...expandedMap };
    visibleExperiences.forEach((item, idx) => {
      next[getItemKey(item, idx)] = targetState;
    });
    setExpandedMap(next);
  };

  return (
    <div className="space-y-6">
      {/* Filter Pills + Expand All Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto">
        <div className="flex flex-wrap justify-center sm:justify-start gap-2">
          {filters.map((filter) => (
            <m.button
              key={filter}
              type="button"
              onClick={() => handleSelectFilter(filter)}
              whileTap={{ scale: 0.96 }}
              className={`px-3.5 py-1.5 text-[10px] md:text-xs font-black transition-all duration-150 uppercase tracking-widest border-2 border-black dark:border-white cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#2B5CE6] text-white shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.8)] -translate-y-0.5 -translate-x-0.5'
                  : 'bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900'
              }`}
            >
              {filter}
            </m.button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleToggleAllVisible}
          className="px-3 py-1.5 bg-[#F5F0E8] dark:bg-[#0F1117] text-black dark:text-white text-[10px] font-black uppercase tracking-widest border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:bg-[#CCFF00] hover:text-black transition-colors cursor-pointer shrink-0"
        >
          {allVisibleExpanded ? 'Collapse All −' : 'Expand All +'}
        </button>
      </div>

      {/* Compact Vertical Spine Timeline */}
      <div data-testid="experience-spine" className="relative pl-12 sm:pl-14 max-w-4xl mx-auto">
        {/* Continuous Vertical Spine Rail */}
        <div className="absolute left-[18px] sm:left-[22px] top-4 bottom-4 w-1 bg-black dark:bg-white" />

        <div className="space-y-3">
          {visibleExperiences.map((item, index) => {
            const key = getItemKey(item, index);
            const displayRole = item.role || 'Software Engineer';
            const displayColor = item.brandColor || '#2B5CE6';
            const isExpanded = isRowExpanded(item, index);

            return (
              <div key={key} className="relative">
                {/* Numbered Node Directly on Spine */}
                <div
                  className="absolute -left-12 sm:-left-14 top-3 w-9 h-9 sm:w-11 sm:h-11 bg-white dark:bg-[#1a1c23] border-2 border-black dark:border-white flex items-center justify-center font-black font-mono text-xs shadow-[2px_2px_0px_#000] z-10 transition-colors duration-150"
                  style={{
                    backgroundColor: isExpanded ? displayColor : undefined,
                    color: isExpanded ? '#ffffff' : undefined,
                  }}
                >
                  {!isExpanded && (
                    <span
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ backgroundColor: displayColor }}
                    />
                  )}
                  <span className={isExpanded ? 'text-white' : 'text-black dark:text-white'}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Horizontal Connector Bridge */}
                <div className="absolute -left-3 top-[29px] sm:top-[33px] w-3 h-0.5 bg-black dark:bg-white" />

                {/* Expandable Timeline Card */}
                <article className="bg-white dark:bg-[#1a1c23] border-2 border-black dark:border-white shadow-[3px_3px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] overflow-hidden relative">
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1.5"
                    style={{ backgroundColor: displayColor }}
                  />

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => handleToggleRow(item, index)}
                    className="w-full text-left px-4 py-3 pl-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F5F0E8]/60 dark:hover:bg-[#0F1117]/60 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <h4 className="font-black text-sm sm:text-base uppercase tracking-tight text-black dark:text-white leading-snug">
                        {displayRole}
                      </h4>
                      <p className="text-xs font-bold text-[#2B5CE6] dark:text-[#5b82ff] truncate mt-0.5">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <time className="bg-[#CCFF00] text-black border border-black px-2 py-0.5 text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                        {item.period || '2020 - Present'}
                      </time>
                      {item.type && (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 border border-black dark:border-white text-black dark:text-white hidden sm:inline-block">
                          {item.type}
                        </span>
                      )}
                      <span
                        aria-hidden="true"
                        className={`w-6 h-6 border-2 border-black dark:border-white flex items-center justify-center font-black text-xs transition-colors ${
                          isExpanded
                            ? 'bg-black text-white dark:bg-white dark:text-black'
                            : 'bg-[#F5F0E8] text-black dark:bg-[#0F1117] dark:text-white'
                        }`}
                      >
                        {isExpanded ? '−' : '+'}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-3.5 pt-2.5 pl-5 border-t border-black/15 dark:border-white/15 text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                          {item.description}
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </article>
              </div>
            );
          })}

          {/* Continuation Node at Bottom of Spine */}
          {hiddenCount > 0 && (
            <div className="relative pt-1">
              <div className="absolute -left-12 sm:-left-14 top-2.5 w-9 h-9 sm:w-11 sm:h-11 bg-[#CCFF00] border-2 border-black flex items-center justify-center font-black text-sm text-black shadow-[2px_2px_0px_#000] z-10">
                {showAll ? '−' : '+'}
              </div>
              <div className="absolute -left-3 top-[27px] sm:top-[31px] w-3 h-0.5 bg-black dark:bg-white" />

              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#CCFF00] text-black text-xs font-black uppercase tracking-widest border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-[#FF4D00] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[5px_5px_0px_#000] transition-all duration-150 cursor-pointer"
              >
                {showAll
                  ? 'Show Fewer Milestones ↑'
                  : `+ ${hiddenCount} Earlier Milestones (2022–2025) ↓`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
