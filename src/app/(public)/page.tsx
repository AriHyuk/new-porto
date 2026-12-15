import Hero from '@/components/Hero/Hero';
import AboutSection from '@/components/About/AboutSection';
import GallerySection from '@/components/Journey/GallerySection';
import ExperienceTab from '@/components/About/Tabs/ExperienceTab';
import PersonalProjectsGrid from '@/components/Journey/PersonalProjectsGrid';
import CertificateSection from '@/components/Certificates/CertificateSection';
import ContactSection from '@/components/Contact/ContactSection';

import { personalProjects, projectsData } from '@/constants/projects';
import { certificatesData } from '@/constants/certificates';
import { experienceData, skills } from '@/constants/about';

// Full static — rendered once at build time, zero runtime overhead
export const dynamic = 'force-static';

export default function Page() {
  // Sort projects by sort_order
  const projects = [...projectsData].sort((a, b) => a.sort_order - b.sort_order);

  // Sort certificates newest first
  const certificates = [...certificatesData].sort(
    (a, b) => new Date(b.issued_at).getTime() - new Date(a.issued_at).getTime()
  );

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <AboutSection skills={skills} />

      {/* Exhibition Gallery, Experience & Personal Projects */}
      <section id="portfolio" className="py-20 md:py-32 relative overflow-hidden bg-white dark:bg-[#1a1c23] border-b-4 border-black dark:border-white transition-colors duration-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 md:mb-20">
            <span className="inline-block bg-black dark:bg-white text-white dark:text-black font-black uppercase tracking-[0.5em] text-[10px] md:text-[12px] mb-6 px-4 py-2 border-2 border-transparent shadow-[4px_4px_0px_rgba(255,255,255,0.5)] dark:shadow-[4px_4px_0px_rgba(0,0,0,1)]">Exhibition &amp; Archive</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-black dark:text-white tracking-tighter leading-[0.9] uppercase drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)] dark:drop-shadow-[4px_4px_0px_rgba(255,255,255,0.2)]">
              Featured <br className="md:hidden" /> <span className="text-[#FF4D00]">Gallery</span>
            </h2>
            <div className="max-w-2xl mx-auto text-black text-base md:text-lg font-bold leading-relaxed p-4 border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] bg-[#CCFF00]">
              Walk the 3D Neo-Brutalist exhibition corridor to inspect live production builds—or switch to grid view anytime.
            </div>
          </div>

          <GallerySection projects={projects} />

          {/* Always-Visible Career & Engineering Timeline */}
          <section id="experience" aria-labelledby="career-timeline" className="mt-20 pt-14 border-t-4 border-black dark:border-white">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block bg-[#2B5CE6] text-white border-2 border-black px-2.5 py-1 text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0px_#000]">
                  Chronological Path
                </span>
                <h3
                  id="career-timeline"
                  className="mt-3 text-2xl md:text-3xl font-black uppercase tracking-tight text-black dark:text-white"
                >
                  Career &amp; Engineering Timeline
                </h3>
              </div>

              <span className="self-start sm:self-auto px-3 py-1.5 bg-[#CCFF00] text-black text-xs font-black uppercase tracking-widest border-2 border-black shadow-[3px_3px_0px_#000]">
                {experienceData.length} Roles
              </span>
            </div>

            <ExperienceTab experiences={experienceData} />
          </section>

          <PersonalProjectsGrid projects={personalProjects} />
        </div>
      </section>

      {/* Certificates Section */}
      <CertificateSection certificates={certificates} />

      {/* Contact Section */}
      <ContactSection />
    </>
  );
}
