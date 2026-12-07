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
  // Seamless loop with 2x duplication on GPU-composited CSS marquee
  const duplicatedCertificates = [...certificates, ...certificates];

  return (
    <div className="overflow-hidden flex w-full py-8 my-4 group/marquee">
      <div
        className={`flex w-max ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        } group-hover/marquee:[animation-play-state:paused] will-change-transform`}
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
