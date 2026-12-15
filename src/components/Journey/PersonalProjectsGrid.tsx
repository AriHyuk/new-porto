import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import type { PersonalProject } from '@/constants/projects';

interface PersonalProjectsGridProps {
  projects: PersonalProject[];
}

function getBentoColSpan(index: number, total: number): string {
  if (total === 5) {
    return index < 2 ? 'md:col-span-3' : 'md:col-span-2';
  }
  if (total % 3 === 0) return 'md:col-span-2';
  if (total % 2 === 0) return 'md:col-span-3';
  return index < 2 ? 'md:col-span-3' : 'md:col-span-2';
}

export default function PersonalProjectsGrid({ projects }: PersonalProjectsGridProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section aria-labelledby="personal-projects" className="mt-16 pt-12 border-t-4 border-black dark:border-white">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-block bg-[#CCFF00] text-black border-2 border-black px-2.5 py-1 text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0px_#000]">
            Side Labs &amp; Experiments
          </span>
          <h3
            id="personal-projects"
            className="mt-3 text-2xl md:text-3xl font-black uppercase tracking-tight text-black dark:text-white"
          >
            Personal Projects
          </h3>
        </div>

        <span className="self-start sm:self-auto px-3 py-1.5 bg-white dark:bg-[#0F1117] text-black dark:text-white text-xs font-black uppercase tracking-widest border-2 border-black dark:border-white shadow-[3px_3px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.2)]">
          {projects.length} Builds
        </span>
      </div>

      {/* Symmetrical 6-col Bento Grid (2+3 on desktop, stacked on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`${getBentoColSpan(index, projects.length)} bg-[#F5F0E8] dark:bg-[#0F1117] border-2 border-black dark:border-white shadow-[5px_5px_0px_rgba(0,0,0,1)] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[7px_7px_0px_rgba(0,0,0,1)] dark:hover:shadow-[7px_7px_0px_rgba(255,255,255,0.3)] transition-all duration-150 flex flex-col justify-between overflow-hidden`}
          >
            {/* Top accent bar */}
            <div className="h-2 w-full" style={{ backgroundColor: project.accentColor }} />

            <div className="p-5 flex-1 flex flex-col gap-3">
              {/* Index & Category */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 bg-black dark:bg-white text-white dark:text-black text-[10px] font-black font-mono uppercase tracking-widest">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="px-2.5 py-0.5 bg-white dark:bg-[#1a1c23] text-black dark:text-white text-[10px] font-black uppercase tracking-wider border border-black dark:border-white">
                  {project.category}
                </span>
              </div>

              <h4 className="text-lg md:text-xl font-black uppercase tracking-tight text-black dark:text-white">
                {project.title}
              </h4>

              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 font-medium">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-white dark:bg-[#1a1c23] text-black dark:text-white text-[10px] font-black uppercase tracking-wider border border-black dark:border-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t-2 border-black dark:border-white bg-white dark:bg-[#1a1c23] flex items-center justify-between gap-2">
              {project.demoUrl || project.url ? (
                <div className="flex flex-wrap items-center gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FF4D00] text-black text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] hover:bg-[#CCFF00] transition-colors"
                    >
                      <span>Live Demo</span>
                      <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#2B5CE6] text-white text-[11px] font-black uppercase tracking-wider border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] hover:bg-[#CCFF00] hover:text-black transition-colors"
                    >
                      <FaGithub className="text-xs" />
                      <span>View Repository</span>
                      <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  )}
                </div>
              ) : (
                <span className="inline-flex items-center px-2.5 py-1 bg-[#F5F0E8] dark:bg-[#0F1117] text-gray-600 dark:text-gray-400 text-[10px] font-black uppercase tracking-wider border border-black/40 dark:border-white/30">
                  Private / Prototype
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
