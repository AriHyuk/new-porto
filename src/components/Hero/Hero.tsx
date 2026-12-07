'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import AnimatedText from './AnimatedText';
import BackgroundShapes from './BackgroundShapes';
import TechPill from './TechPill';
import ScrollIndicator from './ScrollIndicator';
import { SiGo, SiGooglecloud, SiReact } from 'react-icons/si';
import profileAvatar from '../../../public/images/profile/avatar.webp';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center px-0 overflow-x-hidden bg-[#F5F0E8] dark:bg-[#0F1117] transition-colors"
      style={{ minHeight: '100svh', paddingTop: '60px' }}
    >
      {/* Split Background */}
      <BackgroundShapes />

      {/* Main Container — full height on desktop, auto on mobile */}
      <div className="w-full max-w-none flex flex-col md:flex-row items-stretch z-10">

        {/* ─── LEFT PANEL ─── */}
        <div className="w-full md:w-[52%] flex flex-col justify-center px-5 sm:px-10 md:px-12 lg:px-16 xl:px-24 py-10 md:py-0 space-y-5 md:space-y-7 relative bg-[#F5F0E8] dark:bg-[#0F1117] border-b-4 md:border-b-0 md:border-r-4 border-black dark:border-white/20 transition-colors duration-300 z-10">

          {/* Badge pill */}
          <div className="inline-flex items-center w-fit">
            <span className="bg-[#2B5CE6] text-white text-[9px] xs:text-[10px] sm:text-xs font-black uppercase tracking-widest px-3 py-1.5 sm:px-4 sm:py-2 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]">
              I BUILD SYSTEMS THAT SCALE &nbsp;&lt;/&gt;
            </span>
          </div>

          {/* ── Headline ── */}
          <div className="flex flex-col relative w-full overflow-hidden">
            <AnimatedText
              text="Fullstack"
              className="text-[2rem] xs:text-[2.4rem] sm:text-[3.2rem] md:text-[3.6rem] lg:text-[4.5rem] xl:text-[5.2rem] font-black text-gray-900 dark:text-white tracking-tight leading-[0.9] uppercase pb-1"
            />
            <div className="relative mt-0">
              <p className="text-[1.8rem] xs:text-[2.2rem] sm:text-[2.8rem] md:text-[3.3rem] lg:text-[4rem] xl:text-[4.8rem] font-black text-[#2B5CE6] dark:text-[#5b82ff] tracking-tight leading-[1.05] uppercase pb-1">
                Software
              </p>
              <p className="text-[1.8rem] xs:text-[2.2rem] sm:text-[2.8rem] md:text-[3.3rem] lg:text-[4rem] xl:text-[4.8rem] font-black italic text-[#FF4D00] tracking-tight leading-[1.05] uppercase pb-1">
                Engineer.
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base lg:text-lg max-w-md leading-relaxed font-medium border-l-4 border-[#2B5CE6] pl-4">
            Building end-to-end web applications — from intuitive user interfaces
            to scalable backend systems. Architecture-obsessed, detail-oriented.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 sm:gap-4 pt-1">
            <motion.div
              whileHover={{ y: -3, x: -2 }}
              className="relative"
            >
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative block px-6 py-3 sm:px-8 sm:py-4 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-wider text-xs sm:text-sm border-2 border-black shadow-[4px_4px_0px_rgba(43,92,230,1)] hover:shadow-[6px_6px_0px_rgba(43,92,230,1)] transition-shadow duration-200 cursor-pointer"
              >
                <span className="flex items-center gap-2 sm:gap-3">
                  View My Work
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </motion.div>

            {/* Secondary CTA */}
            <motion.div
              whileHover={{ y: -3, x: -2 }}
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block px-6 py-3 sm:px-8 sm:py-4 bg-transparent text-gray-900 dark:text-white font-black uppercase tracking-wider text-xs sm:text-sm border-2 border-black dark:border-white shadow-[4px_4px_0px_rgba(0,0,0,0.3)] hover:shadow-[6px_6px_0px_rgba(0,0,0,0.4)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.3)] transition-shadow duration-200 cursor-pointer"
              >
                Let&apos;s Talk
              </a>
            </motion.div>
          </div>
        </div>

        {/* ─── RIGHT PANEL ─── */}
        <div 
          className="w-full md:w-[48%] flex justify-center items-center relative overflow-hidden py-14 md:py-0 bg-[#2B5CE6] dark:bg-[#1a3ab0] transition-colors duration-300 z-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 2px, transparent 0)`,
            backgroundSize: '28px 28px',
          }}
        >
          {/* Profile image wrapper */}
          <div className="relative flex items-center justify-center">
            {/* Tech Pills */}
            <TechPill
              icon={<SiGo />}
              label="Go"
              className="-top-4 -left-6 md:-top-8 md:-left-10 z-20 hidden sm:flex"
              delay={1.5}
              variant="accent"
            />
            <TechPill
              icon={<SiGooglecloud />}
              label="GCP"
              className="top-1/4 -right-4 md:-right-10 z-20 hidden sm:flex"
              delay={1.8}
              variant="dark"
            />
            <TechPill
              icon={<SiReact />}
              label="React"
              className="bottom-8 -left-4 md:bottom-12 md:-left-10 z-20 hidden sm:flex"
              delay={2.1}
              variant="light"
            />

            <ProfileImage />
          </div>

          {/* Bold label bottom-left of right panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="absolute bottom-8 left-6 md:bottom-10 md:left-8"
          >
            <div className="bg-[#CCFF00] border-2 border-black px-3 py-1.5 md:px-4 md:py-2 shadow-[4px_4px_0px_rgba(0,0,0,1)] rotate-[-2deg]">
              <p className="text-black text-[10px] md:text-xs font-black uppercase tracking-widest">OPEN TO WORK ✓</p>
            </div>
          </motion.div>

          {/* Big decorative text watermark */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="absolute bottom-16 right-6 text-white/10 font-black uppercase text-[5rem] lg:text-[6rem] leading-none select-none hidden md:block"
            aria-hidden="true"
          >
            DEV
          </motion.div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}

function ProfileImage() {
  return (
    <motion.div
      initial={false}
      animate={{ rotate: 2 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ type: 'spring', damping: 15 }}
      className="relative w-44 h-56 xs:w-52 xs:h-64 sm:w-60 sm:h-[300px] md:w-64 md:h-[340px] lg:w-[280px] lg:h-[380px] xl:w-[320px] xl:h-[420px] bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden"
    >
      <Image
        src={profileAvatar}
        alt="Ari Awaludin Profile"
        fill
        priority
        placeholder="blur"
        className="object-cover object-top"
        sizes="(max-width: 480px) 176px, (max-width: 640px) 208px, (max-width: 768px) 240px, (max-width: 1024px) 256px, (max-width: 1280px) 280px, 320px"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />

      {/* Bottom label strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-black px-3 py-1.5 md:px-4 md:py-2">
        <p className="text-white text-[10px] md:text-xs font-black uppercase tracking-widest text-center">
          Ari Awaludin · Serang 🇮🇩
        </p>
      </div>
    </motion.div>
  );
}
