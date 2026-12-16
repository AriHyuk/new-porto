import React from 'react';
import Image from 'next/image';
import { FaCloud, FaCode } from 'react-icons/fa';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiGo,
  SiLaravel,
  SiSupabase,
  SiPostgresql,
  SiGooglecloud,
  SiJira,
  SiDocker,
  SiMysql,
  SiRedis,
  SiVite,
  SiPhp, SiPython, SiFastapi, SiFirebase, SiGit, SiCypress, SiPostman, SiKotlin, SiNestjs,
} from 'react-icons/si';
import { VscBeaker, VscChecklist } from 'react-icons/vsc';
import { TbTestPipe } from 'react-icons/tb';

const icons: Record<string, React.ElementType> = {
  php: SiPhp,
  python: SiPython,
  fastapi: SiFastapi,
  firebase: SiFirebase,
  git: SiGit,
  cypress: SiCypress,
  postman: SiPostman,
  kotlin: SiKotlin,
  nestjs: SiNestjs,
  cloud: FaCloud,

  // Languages & Core
  react: SiReact,
  node: SiNodedotjs,
  nodejs: SiNodedotjs,
  'node.js': SiNodedotjs,
  nextjs: SiNextdotjs,
  next: SiNextdotjs,
  'next.js': SiNextdotjs,
  typescript: SiTypescript,
  ts: SiTypescript,
  javascript: SiJavascript,
  js: SiJavascript,
  tailwindcss: SiTailwindcss,
  tailwind: SiTailwindcss,
  'tailwind-css': SiTailwindcss,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  mysql: SiMysql,
  docker: SiDocker,
  go: SiGo,
  golang: SiGo,
  laravel: SiLaravel,

  // Cloud & Animation
  gcp: SiGooglecloud,
  framer: SiFramer,
  'framer-motion': SiFramer,
  framermotion: SiFramer,
  redis: SiRedis,
  vite: SiVite,

  // Testing & Management
  testing: TbTestPipe,
  playwright: TbTestPipe,
  phpunit: VscBeaker,
  agile: VscChecklist,
  scrum: VscChecklist,
  jira: SiJira,
  code: FaCode,
};

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

// Brand Colors Mapping
export const skillColors: Record<string, string> = {
  react: '#61DAFB',
  nextjs: 'currentColor',
  next: 'currentColor',
  'next.js': 'currentColor',
  node: '#339933',
  nodejs: '#339933',
  'node.js': '#339933',
  typescript: '#3178C6',
  javascript: '#F7DF1E',
  tailwindcss: '#06B6D4',
  tailwind: '#06B6D4',
  supabase: '#3ECF8E',
  postgresql: '#4169E1',
  mysql: '#4479A1',
  docker: '#2496ED',
  go: '#00ADD8',
  golang: '#00ADD8',
  laravel: '#FF2D20',
  gcp: '#4285F4',
  redis: '#DC382D',
  vite: '#646CFF',
  framer: '#0055FF',
  'framer-motion': '#0055FF',
  framermotion: '#0055FF',
  testing: '#2EAD33',
  playwright: '#2EAD33',
  phpunit: '#3C9CD7',
  agile: '#0052CC',
  scrum: '#0052CC',
  jira: '#0052CC',
};

export const getSkillColor = (iconKey: string): string => {
  return skillColors[iconKey.toLowerCase()] || '#3B82F6';
};

const SkillIcon = ({ iconKey, className }: SkillIconProps) => {
  if (!iconKey) return null;

  // Handle URL (Image from Supabase Storage or external)
  if (iconKey.startsWith('http') || iconKey.startsWith('/')) {
    return (
      <div className={`relative w-full h-full ${className}`}>
        <Image
          src={iconKey}
          alt="Skill Icon"
          fill
          className="object-contain"
          sizes="48px"
        />
      </div>
    );
  }

  // Handle Emoji
  if (/\p{Emoji}/u.test(iconKey) && iconKey.length <= 4) {
    return <span className={className}>{iconKey}</span>;
  }

  const normalizedKey = iconKey.toLowerCase().replace(/\s+/g, '');
  const IconComponent = icons[iconKey.toLowerCase()] || icons[normalizedKey] || FaCode;

  return <IconComponent className={className} />;
};

export default SkillIcon;
