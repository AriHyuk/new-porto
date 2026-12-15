'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { m, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import {
  FaChevronLeft,
  FaChevronRight,
  FaCube,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaThLarge,
} from 'react-icons/fa';
import type { Project } from '@/types';
import { buildGalleryExhibits, getProjectShortLabel, type GalleryExhibit } from '@/lib/gallery';
import { hasWebGLSupport } from '@/lib/webgl';
import ProjectCard from '@/components/Projects/ProjectCard';
import SkillIcon, { getSkillColor } from '@/components/UI/SkillIcon';
import { containerVariants } from '@/utils/animation';

const GalleryCanvas3D = dynamic(() => import('./GalleryCanvas3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#F5F0E8] dark:bg-[#0F1117]">
      <div className="w-10 h-10 border-4 border-black dark:border-white border-t-[#2B5CE6] animate-spin" />
      <span className="text-xs font-black uppercase tracking-widest text-black dark:text-white">
        Loading 3D Gallery...
      </span>
    </div>
  ),
});

const ProjectModal = dynamic(() => import('@/components/Projects/ProjectModal'), {
  ssr: false,
});

interface GallerySectionProps {
  projects: Project[];
}

type ViewMode = '3d' | 'grid';

const normalizeTechKey = (tech: string): string =>
  tech.toLowerCase().replace(/[\s.]+/g, '');

export default function GallerySection({ projects }: GallerySectionProps) {
  const { resolvedTheme } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);

  const [selectedSlug, setSelectedSlug] = useState<string>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalState, setModalState] = useState<{ project: Project; imageIndex: number } | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  const allExhibits = useMemo(() => buildGalleryExhibits(projects), [projects]);

  const projectFilters = useMemo(() => {
    return projects.map((project) => {
      const count = allExhibits.filter((ex) => ex.project.slug === project.slug).length;
      return {
        slug: project.slug,
        label: getProjectShortLabel(project),
        count,
      };
    });
  }, [projects, allExhibits]);

  const filteredExhibits = useMemo(() => {
    if (selectedSlug === 'all') return allExhibits;
    return allExhibits.filter((ex) => ex.project.slug === selectedSlug);
  }, [allExhibits, selectedSlug]);

  const filteredProjects = useMemo(() => {
    if (selectedSlug === 'all') return projects;
    return projects.filter((p) => p.slug === selectedSlug);
  }, [projects, selectedSlug]);

  const safeIndex = Math.max(0, Math.min(filteredExhibits.length - 1, activeIndex));
  const activeExhibit: GalleryExhibit | undefined = filteredExhibits[safeIndex] ?? allExhibits[0];

  // Auto-upgrade to 3D Gallery on desktop after hydration
  useEffect(() => {
    const canUseWebGL = hasWebGLSupport();
    setWebglSupported(canUseWebGL);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;

    if (canUseWebGL && !prefersReducedMotion && isDesktop) {
      setViewMode('3d');
    }
  }, []);

  // Lazy-mount 3D canvas only when user approaches #portfolio
  useEffect(() => {
    const el = stageRef.current;
    if (!el || isNearViewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isNearViewport, viewMode]);

  const handleFilterChange = (slug: string) => {
    setSelectedSlug(slug);
    setActiveIndex(0);
  };

  const handleFallbackToGrid = useCallback(() => {
    setWebglSupported(false);
    setViewMode('grid');
  }, []);

  const openExhibitModal = useCallback((exhibit: GalleryExhibit) => {
    setModalState({ project: exhibit.project, imageIndex: exhibit.imageIndex });
  }, []);

  const isDark = resolvedTheme !== 'light';

  return (
    <div ref={stageRef} className="w-full space-y-8">
      {/* Top Toolbar: Project Filters + 3D Gallery / Grid Toggle */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#F5F0E8] dark:bg-[#0F1117] border-2 border-black dark:border-white p-3 md:p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.2)]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className={`px-3.5 py-2 text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white transition-all duration-150 cursor-pointer ${
              selectedSlug === 'all'
                ? 'bg-[#2B5CE6] text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.6)] -translate-y-0.5'
                : 'bg-white dark:bg-[#1a1c23] text-black dark:text-white hover:bg-[#CCFF00] hover:text-black'
            }`}
          >
            All Exhibits ({allExhibits.length})
          </button>

          {projectFilters.map((pf) => {
            const active = selectedSlug === pf.slug;
            return (
              <button
                key={pf.slug}
                type="button"
                onClick={() => handleFilterChange(pf.slug)}
                className={`px-3.5 py-2 text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#2B5CE6] text-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.6)] -translate-y-0.5'
                    : 'bg-white dark:bg-[#1a1c23] text-black dark:text-white hover:bg-[#CCFF00] hover:text-black'
                }`}
              >
                {pf.label} ({pf.count})
              </button>
            );
          })}
        </div>

        {/* Mode Toggle */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            type="button"
            disabled={!webglSupported}
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              viewMode === '3d'
                ? 'bg-[#CCFF00] text-black shadow-[2px_2px_0px_#000]'
                : 'bg-white dark:bg-[#1a1c23] text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            title={webglSupported ? 'Interactive 3D Museum Corridor' : 'WebGL unavailable on this device'}
          >
            <FaCube className="text-xs" />
            <span>3D Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white transition-all duration-150 cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#CCFF00] text-black shadow-[2px_2px_0px_#000]'
                : 'bg-white dark:bg-[#1a1c23] text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <FaThLarge className="text-xs" />
            <span>Grid View</span>
          </button>
        </div>
      </div>

      {/* MODE 1: 3D MUSEUM GALLERY + HTML EXHIBITION PLACARD */}
      {viewMode === '3d' && activeExhibit ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 3D Museum Corridor */}
          <div
            tabIndex={0}
            aria-label="3D Museum Gallery — use Left and Right arrow keys to walk between exhibits"
            onKeyDown={(e) => {
              if (modalState) return;
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                setActiveIndex((prev) => Math.min(filteredExhibits.length - 1, prev + 1));
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setActiveIndex((prev) => Math.max(0, prev - 1));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                openExhibitModal(activeExhibit);
              }
            }}
            className="lg:col-span-8 flex flex-col border-4 border-black dark:border-white bg-[#F5F0E8] dark:bg-[#0F1117] shadow-[8px_8px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.2)] overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2B5CE6]"
          >
            <div className="relative flex-1 min-h-[440px] lg:min-h-[540px] w-full">
              {isNearViewport ? (
                <GalleryCanvas3D
                  exhibits={filteredExhibits}
                  activeIndex={safeIndex}
                  onSelectIndex={setActiveIndex}
                  onInspectExhibit={openExhibitModal}
                  onFallbackToGrid={handleFallbackToGrid}
                  isDark={isDark}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-500">
                    Preparing 3D Gallery...
                  </span>
                </div>
              )}

              {/* Top-left floating HUD badge */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-[#CCFF00] text-black text-[10px] font-black uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_#000]">
                  {activeExhibit.code} · {String(safeIndex + 1).padStart(2, '0')} / {String(filteredExhibits.length).padStart(2, '0')}
                </span>
                <span className="px-3 py-1 bg-white dark:bg-[#1a1c23] text-black dark:text-white text-[10px] font-black uppercase tracking-widest border-2 border-black dark:border-white shadow-[2px_2px_0px_#000]">
                  {safeIndex % 2 === 0 ? 'Left Wall' : 'Right Wall'}
                </span>
              </div>

              {/* Bottom-left interaction hint */}
              <div className="pointer-events-none absolute bottom-3 left-4 z-10">
                <span className="px-2.5 py-1 bg-white/90 dark:bg-black/80 text-black dark:text-white text-[10px] font-bold uppercase tracking-wider border border-black dark:border-white">
                  Drag · Click Frame to Inspect · ← → Keys
                </span>
              </div>
            </div>

            {/* Bottom Exhibition Stepper Strip */}
            <div className="border-t-2 border-black dark:border-white bg-white dark:bg-[#1a1c23] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {filteredExhibits.map((ex, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      title={`${ex.project.title} — ${ex.caption}`}
                      className={`px-2 py-1 text-[10px] font-black font-mono border-2 border-black dark:border-white transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#2B5CE6] text-white shadow-[2px_2px_0px_#000] -translate-y-0.5'
                          : 'bg-[#F5F0E8] dark:bg-black text-black dark:text-white hover:bg-[#CCFF00] hover:text-black'
                      }`}
                    >
                      {ex.code}
                    </button>
                  );
                })}
              </div>

              {filteredExhibits.length > 1 && (
                <input
                  type="range"
                  min={0}
                  max={filteredExhibits.length - 1}
                  value={safeIndex}
                  onChange={(e) => setActiveIndex(Number(e.target.value))}
                  aria-label="Walk through 3D gallery exhibits"
                  className="w-28 sm:w-36 accent-[#2B5CE6] cursor-pointer"
                />
              )}
            </div>
          </div>

          {/* Right: Synchronized Neo-Brutalist Exhibition Detail Card */}
          <aside className="lg:col-span-4 bg-white dark:bg-[#1a1c23] border-4 border-black dark:border-white shadow-[8px_8px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.2)] flex flex-col justify-between relative overflow-hidden">
            <div className="h-2.5 w-full" style={{ backgroundColor: activeExhibit.accentColor }} />

            <div className="p-5 sm:p-6 flex-1 flex flex-col gap-4">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeExhibit.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4 flex-1 flex flex-col"
                >
                  {/* Exhibit Code & Category */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-[#CCFF00] text-black text-[10px] font-black font-mono uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_#000]">
                      {activeExhibit.code}
                    </span>
                    <span className="px-2.5 py-1 bg-black dark:bg-white text-white dark:text-black text-[10px] font-black uppercase tracking-widest">
                      {activeExhibit.project.category || 'Showcase'}
                    </span>
                  </div>

                  {/* Project Title & Exhibit Caption */}
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight leading-tight text-black dark:text-white">
                      {activeExhibit.project.title}
                    </h3>
                    <p className="text-xs font-black uppercase tracking-wider text-[#2B5CE6] dark:text-[#5b82ff] mt-1">
                      {activeExhibit.caption}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-bold leading-relaxed">
                    {activeExhibit.project.summary || activeExhibit.project.description}
                  </p>

                  {/* Curated Key Highlights (replaces duplicate thumbnail) */}
                  {activeExhibit.project.key_features && activeExhibit.project.key_features.length > 0 && (
                    <div className="bg-[#F5F0E8] dark:bg-[#0F1117] border-2 border-black dark:border-white p-3.5 space-y-2">
                      <span className="block text-[10px] font-black uppercase tracking-widest text-gray-600 dark:text-gray-400">
                        Key Highlights
                      </span>
                      <ul className="space-y-1.5">
                        {activeExhibit.project.key_features.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs font-bold text-black dark:text-white leading-snug">
                            <span className="w-2 h-2 bg-[#CCFF00] border border-black mt-1 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack */}
                  {activeExhibit.project.tech_stack && activeExhibit.project.tech_stack.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {activeExhibit.project.tech_stack.slice(0, 5).map((tech) => {
                        const key = normalizeTechKey(tech);
                        const color = getSkillColor(key);
                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F5F0E8] dark:bg-black border-2 border-black dark:border-white text-[10px] font-black uppercase tracking-wider text-black dark:text-white"
                          >
                            <span style={key === 'nextjs' ? undefined : { color }} className="text-xs">
                              <SkillIcon iconKey={key} />
                            </span>
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-2 mt-auto flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => openExhibitModal(activeExhibit)}
                      className="w-full py-2.5 px-4 bg-[#FF4D00] text-black font-black text-xs uppercase tracking-widest border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-[#CCFF00] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FaLayerGroup className="text-xs" />
                      <span>Inspect Fullscreen</span>
                    </button>
                    <div className="flex gap-2">
                      <Link
                        href={`/projects/${activeExhibit.project.slug}`}
                        className="flex-1 py-2.5 px-3 bg-[#2B5CE6] text-white font-black text-[11px] uppercase tracking-wider border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] hover:opacity-95 text-center"
                      >
                        Case Study →
                      </Link>
                      {activeExhibit.project.demo_url && (
                        <a
                          href={activeExhibit.project.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-2.5 bg-white dark:bg-black text-black dark:text-white font-black text-[11px] uppercase border-2 border-black dark:border-white shadow-[3px_3px_0px_#000] inline-flex items-center justify-center"
                          title="Open Live Site"
                        >
                          <FaExternalLinkAlt className="text-xs" />
                        </a>
                      )}
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>

            {/* Prev / Next Navigation Footer */}
            <div className="border-t-2 border-black dark:border-white px-5 py-3.5 bg-[#F5F0E8] dark:bg-[#0F1117] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-[#1a1c23] text-black dark:text-white text-xs font-black uppercase tracking-wider border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <FaChevronLeft className="text-[10px]" />
                <span>Prev</span>
              </button>

              <span className="text-xs font-black font-mono text-black dark:text-white">
                {String(safeIndex + 1).padStart(2, '0')} / {String(filteredExhibits.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                disabled={safeIndex >= filteredExhibits.length - 1}
                onClick={() => setActiveIndex((prev) => Math.min(filteredExhibits.length - 1, prev + 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#CCFF00] text-black text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <FaChevronRight className="text-[10px]" />
              </button>
            </div>
          </aside>
        </div>
      ) : (
        /* MODE 2: GRID VIEW FALLBACK (Mobile / Reduced Motion / Toggle) */
        <m.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setModalState({ project, imageIndex: 0 })}
            />
          ))}
        </m.div>
      )}

      {/* Existing Project Modal */}
      {modalState && (
        <ProjectModal
          project={modalState.project}
          initialImageIndex={modalState.imageIndex}
          isOpen={true}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  );
}
