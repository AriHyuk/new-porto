'use client';

import { m } from 'framer-motion';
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
      className="relative flex items-center justify-center px-0 overflow-x-hidden bg-[#F5F0E8] dark:bg-[#0F1117] transition-colors min-h-svh pt-[66px] md:pt-[70px]"
    >
      {/* Split Background */}
      <BackgroundShapes />

      {/* Main Container — full height on desktop, auto on mobile */}
      <div className="w-full max-w-none flex flex-col md:flex-row items-stretch z-10 min-h-[calc(100svh-66px)] md:min-h-[calc(100svh-70px)]">

        {/* ─── LEFT PANEL ─── */}
        <div className="w-full md:w-[52%] flex flex-col justify-center px-5 sm:px-10 md:px-10 lg:px-14 xl:px-20 py-8 md:py-6 lg:py-8 space-y-4 lg:space-y-5 relative bg-[#F5F0E8] dark:bg-[#0F1117] border-b-4 md:border-b-0 md:border-r-4 border-black dark:border-white/20 transition-colors duration-300 z-10">

          {/* Badge pill */}
          <div className="inline-flex items-center w-fit">
            <span className="bg-[#2B5CE6] text-white text-[9px] xs:text-[10px] sm:text-xs font-black uppercase tracking-widest px-3 py-1.5 sm:px-4 sm:py-2 border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]">
              BNSP-certified programmer
            </span>
          </div>

          {/* ── Headline ── */}
          <div className="flex flex-col relative w-full overflow-hidden">
            <AnimatedText
              text="Fullstack"
              className="text-[2rem] xs:text-[2.4rem] sm:text-[3rem] md:text-[3rem] lg:text-[3.75rem] xl:text-[4.6rem] font-black text-gray-900 dark:text-white tracking-tight leading-[0.92] uppercase pb-0.5"
            />
            <div className="relative mt-0">
              <p className="text-[1.8rem] xs:text-[2.2rem] sm:text-[2.7rem] md:text-[2.75rem] lg:text-[3.4rem] xl:text-[4.2rem] font-black text-[#2B5CE6] dark:text-[#5b82ff] tracking-tight leading-[1.0] uppercase pb-0.5">
                Software
              </p>
              <p className="text-[1.8rem] xs:text-[2.2rem] sm:text-[2.7rem] md:text-[2.75rem] lg:text-[3.4rem] xl:text-[4.2rem] font-black italic text-[#FF4D00] tracking-tight leading-[1.0] uppercase pb-0.5">
                Engineer.
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300 text-sm md:text-[15px] lg:text-base max-w-lg leading-relaxed font-medium border-l-4 border-[#2B5CE6] pl-4">
            I build training platforms for BSN and marketplaces for campus and retail teams.
            My work spans database design, automated tests and deployment.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 sm:gap-4 pt-1">
            <div className="relative hover:-translate-y-0.5 hover:-translate-x-0.5 transition-transform duration-150">
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative block px-5 py-2.5 sm:px-7 sm:py-3.5 bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-wider text-xs sm:text-sm border-2 border-black shadow-[4px_4px_0px_rgba(43,92,230,1)] hover:shadow-[6px_6px_0px_rgba(43,92,230,1)] transition-shadow duration-200 cursor-pointer"
              >
                <span className="flex items-center gap-2 sm:gap-3">
                  View My Work
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>

            {/* Secondary CTA */}
            <div className="hover:-translate-y-0.5 hover:-translate-x-0.5 transition-transform duration-150">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block px-5 py-2.5 sm:px-7 sm:py-3.5 bg-transparent text-gray-900 dark:text-white font-black uppercase tracking-wider text-xs sm:text-sm border-2 border-black dark:border-white shadow-[4px_4px_0px_rgba(0,0,0,0.3)] hover:shadow-[6px_6px_0px_rgba(0,0,0,0.4)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.3)] transition-shadow duration-200 cursor-pointer"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        </div>

        {/* ─── RIGHT PANEL ─── */}
        <div 
          className="w-full md:w-[48%] flex flex-col justify-center items-center relative overflow-hidden py-12 md:py-8 px-8 bg-[#2B5CE6] dark:bg-[#1a3ab0] transition-colors duration-300 z-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 2px, transparent 0)`,
            backgroundSize: '28px 28px',
          }}
        >
          {/* Profile image wrapper */}
          <div className="relative z-20 flex items-center justify-center mb-10 md:mb-12">
            {/* Tech Pills */}
            <TechPill
              icon={<SiGo />}
              label="Go"
              className="-top-3 -left-4 lg:-top-5 lg:-left-8 z-20 hidden sm:flex"
              delay={1.5}
              variant="accent"
            />
            <TechPill
              icon={<SiGooglecloud />}
              label="GCP"
              className="top-1/4 -right-4 lg:-right-8 z-20 hidden sm:flex"
              delay={1.8}
              variant="dark"
            />
            <TechPill
              icon={<SiReact />}
              label="React"
              className="bottom-12 -left-4 lg:bottom-14 lg:-left-8 z-20 hidden sm:flex"
              delay={2.1}
              variant="light"
            />

            <ProfileImage />
          </div>

          {/* Bold label bottom-left of right panel */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="absolute bottom-4 left-5 md:bottom-5 md:left-6 lg:left-16 z-20"
          >
            <div className="bg-[#CCFF00] border-2 border-black px-3 py-1.5 md:px-4 md:py-2 shadow-[4px_4px_0px_rgba(0,0,0,1)] rotate-[-2deg]">
              <p className="text-black text-[10px] md:text-xs font-black uppercase tracking-widest">OPEN TO WORK ✓</p>
            </div>
          </m.div>

          {/* Big decorative text watermark */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="absolute bottom-6 right-5 text-white/10 font-black uppercase text-[4rem] lg:text-[5.5rem] leading-none select-none hidden md:block z-0"
            aria-hidden="true"
          >
            DEV
          </m.div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}

function ProfileImage() {
  return (
    <m.div
      initial={false}
      animate={{ rotate: 2 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ type: 'spring', damping: 15 }}
      className="relative w-44 h-56 xs:w-52 xs:h-64 sm:w-56 sm:h-[280px] md:w-56 md:h-[290px] lg:w-[250px] lg:h-[320px] xl:w-[290px] xl:h-[370px] bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] overflow-hidden"
    >
      <Image
        src={profileAvatar}
        alt="Ari Awaludin Profile"
        fill
        priority
        placeholder="blur"
        className="object-cover object-top"
        sizes="(max-width: 480px) 176px, (max-width: 640px) 208px, (max-width: 768px) 224px, (max-width: 1280px) 250px, 290px"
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
    </m.div>
  );
}
