'use client';

import { useEffect, type RefObject } from 'react';

/**
 * Calls `onProgress` on every animation frame while scrolling, with how far
 * the element has travelled through the viewport: 0 when its top enters at
 * the bottom of the screen, 1 when its bottom leaves at the top. Does nothing
 * for reduced-motion users.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | SVGElement | null>,
  onProgress: (progress: number, rect: DOMRect, viewportHeight: number) => void,
  { reducedValue = 1 }: { reducedValue?: number } = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onProgress(reducedValue, el.getBoundingClientRect(), window.innerHeight);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - rect.top) / (vh + rect.height);
      onProgress(Math.min(1, Math.max(0, p)), rect, vh);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
