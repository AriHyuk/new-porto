'use client';

import { useEffect, useRef, useState } from 'react';

interface UseCountUpOptions {
  /** Target numeric value */
  target: number;
  /** Duration of animation in milliseconds */
  duration?: number;
  /** Number of decimal places to display */
  decimals?: number;
  /** Easing function — defaults to easeOut cubic */
  easing?: (t: number) => number;
}

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

/**
 * Animates a number from 0 to `target` when the ref element enters the viewport.
 * Returns both the current display value and a ref to attach to the container.
 */
export function useCountUp({
  target,
  duration = 1800,
  decimals = 0,
  easing = easeOutCubic,
}: UseCountUpOptions) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    completedRef.current = false;
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const startAnimation = () => {
      if (prefersReducedMotion || duration <= 0) {
        completedRef.current = true;
        setCount(target);
        return;
      }

      let startTime: number | null = null;

      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = Math.max(0, now - startTime);
        const progress = Math.min(elapsed / duration, 1);

        if (progress >= 1) {
          completedRef.current = true;
          rafRef.current = null;
          setCount(target);
          return;
        }

        const current = easing(progress) * target;
        setCount(parseFloat(current.toFixed(decimals)));
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !completedRef.current && rafRef.current === null) {
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [target, duration, decimals, easing]);

  const display = count.toFixed(decimals);

  return { display, ref };
}
