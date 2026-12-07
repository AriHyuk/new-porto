'use client';

import dynamic from 'next/dynamic';

const ScrollProgress = dynamic(() => import('./ScrollProgress'), {
  ssr: false,
});

const CustomCursor = dynamic(() => import('./CustomCursor'), {
  ssr: false,
});

export default function VisualEffects() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
    </>
  );
}
