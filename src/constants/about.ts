import { IconType } from 'react-icons';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

export interface SocialLink {
  icon: IconType;
  url: string;
  label: string;
  color: string;
}

export interface Skill {
  name: string;
  icon_key: string;
  category: 'Frontend' | 'Backend' | 'Language' | 'Database' | 'Cloud & AI' | 'Engineering' | 'Exploring' | 'Tools';
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  type: 'Internship' | 'Fulltime' | 'Freelance' | 'Project' | 'Academic' | 'Organization';
  brandColor: string;
  projectSlug?: string;
}

export interface Service {
  title: string;
  description: string;
  iconKey: string;
  features: string[];
}

export const socialLinks: SocialLink[] = [
  {
    icon: FaGithub,
    url: 'https://github.com/AriHyuk',
    label: 'GitHub',
    color: 'hover:text-gray-900 dark:hover:text-white',
  },
  {
    icon: FaLinkedin,
    url: 'https://linkedin.com/in/ariawaludin',
    label: 'LinkedIn',
    color: 'hover:text-blue-600',
  },
  {
    icon: FaTwitter,
    url: 'https://twitter.com/arihyuk',
    label: 'Twitter',
    color: 'hover:text-blue-400',
  },
];

export const contactInfo = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'ariawl0209@gmail.com',
    href: 'mailto:ariawl0209@gmail.com',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    value: 'Kab. Serang, Banten',
    href: 'https://maps.google.com/?q=Kabupaten+Serang,Banten,Indonesia',
  },
  {
    icon: FaPhone,
    label: 'Phone',
    value: '+62 858 9370 7918',
    href: 'tel:+6285893707918',
  },
];

export const skills: Skill[] = [
  { name: 'PHP', icon_key: 'php', category: 'Language' },
  { name: 'TypeScript', icon_key: 'typescript', category: 'Language' },
  { name: 'JavaScript', icon_key: 'javascript', category: 'Language' },
  { name: 'Go', icon_key: 'go', category: 'Language' },
  { name: 'Python', icon_key: 'python', category: 'Language' },
  { name: 'React', icon_key: 'react', category: 'Frontend' },
  { name: 'Next.js', icon_key: 'nextjs', category: 'Frontend' },
  { name: 'Tailwind CSS', icon_key: 'tailwindcss', category: 'Frontend' },
  { name: 'Laravel', icon_key: 'laravel', category: 'Backend' },
  { name: 'FastAPI', icon_key: 'fastapi', category: 'Backend' },
  { name: 'MySQL', icon_key: 'mysql', category: 'Database' },
  { name: 'Redis', icon_key: 'redis', category: 'Database' },
  { name: 'AWS EC2', icon_key: 'cloud', category: 'Cloud & AI' },
  { name: 'Vertex AI & Cloud Run', icon_key: 'gcp', category: 'Cloud & AI' },
  { name: 'Firebase', icon_key: 'firebase', category: 'Cloud & AI' },
  { name: 'Hermes & OpenClaw', icon_key: 'code', category: 'Cloud & AI' },
  { name: 'Docker', icon_key: 'docker', category: 'Tools' },
  { name: 'Git & CI/CD', icon_key: 'git', category: 'Tools' },
  { name: 'Playwright', icon_key: 'playwright', category: 'Engineering' },
  { name: 'Cypress', icon_key: 'cypress', category: 'Engineering' },
  { name: 'PHPUnit', icon_key: 'phpunit', category: 'Engineering' },
  { name: 'Postman', icon_key: 'postman', category: 'Engineering' },
  { name: 'UAT, PRDs & ADRs', icon_key: 'agile', category: 'Engineering' },
  { name: 'Kotlin', icon_key: 'kotlin', category: 'Exploring' },
  { name: 'NestJS', icon_key: 'nestjs', category: 'Exploring' },
  { name: 'PostgreSQL', icon_key: 'postgresql', category: 'Exploring' },
];

export const experienceData: Experience[] = [
  {
    period: 'Sep 2026 – Present',
    role: 'Programmer Intern',
    company: 'Pusbang SDM SPK · Badan Standardisasi Nasional (BSN)',
    type: 'Internship',
    brandColor: '#007CA6',
    projectSlug: 'diklat-bsn',
    description: 'Independently relaunched Portal Diklat BSN. In a two-person team, built UKOM Terpadu with timed exams and automatic scoring, and Si MASLINE with a traceable licensing workflow. Contributed to core SIJAFUNG modules before handover.',
  },
  {
    period: 'Nov 2025 – Sep 2026',
    role: 'Backend Developer',
    company: 'Siju Shop',
    type: 'Project',
    brandColor: '#00845B',
    description: 'Built marketplace APIs with the Siju Shop team. Implemented distance-based matching for the Shijuman campus pickup service and used Midtrans callbacks to keep payment status up to date.',
  },
  {
    period: 'Jun 2026',
    role: 'Hackathon Speaker & Judge',
    company: 'HIMTIF · Universitas Pamulang',
    type: 'Organization',
    brandColor: '#8B5CF6',
    description: 'Presented “Design is a Decision, Not Decoration” and evaluated about nine projects using a shared judging rubric.',
  },
  {
    period: 'Aug 2025 – Jan 2026',
    role: 'Freelance Fullstack Developer',
    company: 'Kundalini',
    type: 'Freelance',
    brandColor: '#10B981',
    description: 'Built an online store spanning multiple product categories, including inventory, transactions and sales reports. Tested successful purchases and failure scenarios with Cypress.',
  },
  {
    period: 'May 2025 – Oct 2026',
    role: 'Thesis Developer · LabShare',
    company: 'Universitas Pamulang',
    type: 'Academic',
    brandColor: '#3B82F6',
    projectSlug: 'labshare-unpam',
    description: 'Partnered with the Islamic Economics study program to build a Laravel and React marketplace with installment payments and independently managed vendor inventories.',
  },
  {
    period: 'Mar 2025 – Jun 2025',
    role: 'Fullstack Developer Intern',
    company: 'PT Fajar Putra Cikande',
    type: 'Internship',
    brandColor: '#F59E0B',
    projectSlug: 'fajar-putra-cikande',
    description: 'Worked in a team of three. Designed the database schema, implemented backend logic and interfaces, and tested my assigned modules.',
  },
  {
    period: 'Feb 2024 – 2026',
    role: 'Member, then Deputy Head of Research & Technology',
    company: 'HIMTIF · Universitas Pamulang',
    type: 'Organization',
    brandColor: '#8B5CF6',
    description: 'Joined in February 2024 and took on the deputy head role in February 2025.',
  },
  {
    period: '2024 – Present',
    role: 'Member',
    company: 'Google Developer Group on Campus',
    type: 'Organization',
    brandColor: '#4285F4',
    description: 'Participate in the campus developer community.',
  },
  {
    period: '2022 – 2026',
    role: 'Bachelor’s Degree in Informatics Engineering',
    company: 'Universitas Pamulang',
    type: 'Academic',
    brandColor: '#3B82F6',
    description: 'Graduated with a GPA of 3.53/4.00. My final project was LabShare, a multi-vendor marketplace with installment payments.',
  },
];

export const servicesData: Service[] = [
  {
    title: 'High-Scale Web Development',
    description: 'Engineering resilient, lightning-fast web applications using Laravel, React and Next.js.',
    iconKey: 'web',
    features: ['Laravel & React Applications', 'Secure RESTful API Ecosystems', 'SEO & Core Web Vitals Focus', 'High Scalability & Performance'],
  },
  {
    title: 'Cloud & AI Integration',
    description: 'Supercharging products with intelligent AI agents and scalable cloud infrastructure on Google Cloud Platform.',
    iconKey: 'cloud',
    features: ['GCP / Vertex AI Agents', 'Automated CI/CD Pipelines', 'Docker & VPS Deployment', 'Cloud Cost Optimization'],
  },
  {
    title: 'Fullstack Systems',
    description: 'Building end-to-end solutions from complex database schemas to interactive user interfaces with modern tech stacks.',
    iconKey: 'backend',
    features: ['Laravel / Go Microservices', 'Relational DB Design & Ops', 'Real-time WebSocket Features', 'Advanced Auth & Security'],
  },
  {
    title: 'Strategic Mentorship',
    description: 'Leading teams and workshops to bridge the gap between academic learning and modern industry standards.',
    iconKey: 'design',
    features: ['Technical Workshops', 'Engineering Best Practices', 'Agile/Scrum Methodologies', 'Leadership & Tech Research'],
  },
];
