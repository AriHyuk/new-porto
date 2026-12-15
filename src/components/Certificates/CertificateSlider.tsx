'use client';

import { Certificate } from '@/types/certificate';
import CertificateCard from './CertificateCard';

interface CertificateSliderProps {
  certificates: Certificate[];
  direction?: 'left' | 'right';
  speed?: number;
  onCardClick: (cert: Certificate) => void;
}

export default function CertificateSlider({
  certificates,
  direction = 'left',
  speed = 40,
  onCardClick,
}: CertificateSliderProps) {
  // Ensure each half-track spans wide viewports cleanly without gaps
  const baseTrack = certificates.length < 4 ? [...certificates, ...certificates] : certificates;
  const duplicatedCertificates = [...baseTrack, ...baseTrack];

  return (
    <div className="overflow-hidden flex w-full py-8 my-4">
      <div
        className={`flex w-max ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        } will-change-transform`}
        style={{ animationDuration: `${speed}s` }}
      >
        {duplicatedCertificates.map((cert, index) => (
          <CertificateCard
            key={`${cert.id}-${index}`}
            certificate={cert}
            onClick={onCardClick}
          />
        ))}
      </div>
    </div>
  );
}
