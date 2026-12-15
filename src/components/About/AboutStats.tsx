'use client';

import { m } from 'framer-motion';
import { containerVariants, itemVariants } from '@/utils/animation';
import { projectsData, personalProjects } from '@/constants/projects';
import { skills } from '@/constants/about';
import { certificatesData } from '@/constants/certificates';

interface Stat {
  label: string;
  value: string;
  suffix: string;
}

interface AboutStatsProps {
  stats?: Stat[];
}

const FALLBACK_STATS: Stat[] = [
  { label: 'University GPA', value: '3.53', suffix: '/4.00' },
  { label: 'Shipped Projects', value: String(projectsData.length + personalProjects.length), suffix: '+' },
  { label: 'Tech & Tools', value: String(skills.length), suffix: '' },
  { label: 'Certifications', value: String(certificatesData.length), suffix: '+' },
];

interface StatCardProps {
  stat: Stat;
}

function StatCard({ stat }: StatCardProps) {
  return (
    <m.div
      variants={itemVariants}
      className="bg-[#F5F0E8] dark:bg-[#1a1c23] p-4 md:p-6 border-2 border-black dark:border-white flex flex-col items-center justify-center text-center group hover:bg-[#CCFF00] dark:hover:bg-[#2B5CE6] transition-all duration-150 shadow-[4px_4px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.2)] hover:translate-y-[-2px] hover:translate-x-[-2px] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_rgba(255,255,255,0.3)]"
    >
      <div className="flex items-baseline justify-center gap-0.5 text-2xl sm:text-3xl lg:text-4xl font-black text-black dark:text-white mb-2 tracking-tighter group-hover:text-black dark:group-hover:text-white transition-colors leading-none tabular-nums">
        <span>{stat.value}</span>
        {stat.suffix && (
          <span className="text-xs md:text-sm font-black text-[#2B5CE6] group-hover:text-black dark:text-[#5b82ff] dark:group-hover:text-white">
            {stat.suffix}
          </span>
        )}
      </div>
      <p className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.12em] leading-snug text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors">
        {stat.label}
      </p>
    </m.div>
  );
}

export default function AboutStats({ stats: propStats }: AboutStatsProps) {
  const stats = propStats?.length ? propStats : FALLBACK_STATS;

  return (
    <m.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4 p-2"
    >
      {stats.map((stat) => (
        <StatCard key={stat.label} stat={stat} />
      ))}
    </m.div>
  );
}
