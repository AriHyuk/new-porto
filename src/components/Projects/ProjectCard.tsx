'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import SkillIcon, { getSkillColor } from '@/components/UI/SkillIcon';
import type { Project } from '@/types';
import { itemVariants } from '@/utils/animation';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
  layoutId?: string;
}

const normalizeTechKey = (tech: string): string =>
  tech.toLowerCase().replace(/[\s.]+/g, '');

export default function ProjectCard({ project, onClick, layoutId }: ProjectCardProps) {
  if (!project) return null;

  return (
    <motion.div
      layoutId={layoutId}
      className="group relative h-full flex flex-col cursor-pointer bg-white dark:bg-[#1a1c23] border-2 border-black dark:border-white transition-all duration-150 overflow-hidden shadow-[4px_4px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.2)] hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_rgba(255,255,255,0.3)]"
      variants={itemVariants}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden border-b-2 border-black dark:border-white bg-[#CCFF00]">
        <Image
          src={project.image_url || 'https://placehold.co/800x600?text=Project'}
          alt={project.title}
          fill
          className="object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out grayscale hover:grayscale-0"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 bg-black dark:bg-white text-white dark:text-black text-[10px] font-black uppercase tracking-widest border-2 border-transparent shadow-[2px_2px_0px_rgba(255,255,255,0.5)] dark:shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            {project.category || 'Showcase'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6 relative z-20">
        <h3 className="text-xl md:text-2xl font-black text-black dark:text-white mb-2 uppercase tracking-tight">
          {project.title}
        </h3>

        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed line-clamp-2 md:line-clamp-3 mb-6 font-bold">
          {project.summary || project.description}
        </p>

        <div className="mt-auto pt-6 border-t-2 border-black dark:border-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            {project.tech_stack?.slice(0, 4).map((tech, i) => {
              const key = normalizeTechKey(tech);
              const color = getSkillColor(key);
              return (
                <div
                  key={i}
                  className="text-xl text-black dark:text-white grayscale group-hover:grayscale-0 transition-all duration-300"
                  style={key === 'nextjs' ? undefined : { color }}
                  title={tech}
                >
                  <SkillIcon iconKey={key} />
                </div>
              );
            })}
            {project.tech_stack && project.tech_stack.length > 4 && (
              <span className="text-[10px] font-black text-black tracking-tighter bg-[#CCFF00] border-2 border-black px-1 shadow-[1px_1px_0px_rgba(0,0,0,1)]">
                +{project.tech_stack.length - 4}
              </span>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF4D00] text-black font-black text-[11px] uppercase tracking-wider border-2 border-black dark:border-white shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.4)] hover:bg-[#CCFF00] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150"
            title={`Read full case study for ${project.title}`}
          >
            <span>Case Study</span>
            <span className="text-sm font-black">→</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
