'use client';

import { useRef } from 'react';
import { useScrollProgress } from './useScrollProgress';

/**
 * A cover photo that drifts slightly slower than the page as it scrolls past.
 * Ported from the Free Range Dad storefront. The image is scaled up a touch so
 * the drift never exposes an edge. Reduced-motion visitors get a still image.
 *
 * `name` is a file stem in /public/scenes, exported at 800 and 1440 wide.
 */
export default function ParallaxImage({
  name,
  alt,
  className = '',
  strength = 50,
  position = 'center',
}: {
  name: string;
  alt: string;
  className?: string;
  /** Total travel in pixels across the full scroll-through. */
  strength?: number;
  position?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useScrollProgress(
    wrap,
    (p) => {
      if (img.current) {
        const y = (p - 0.5) * strength;
        img.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.12)`;
      }
    },
    { reducedValue: 0.5 }
  );

  return (
    <div ref={wrap} className={`scene ${className}`}>
      <img
        ref={img}
        src={`/scenes/${name}-1440.webp`}
        srcSet={`/scenes/${name}-800.webp 800w, /scenes/${name}-1440.webp 1440w`}
        sizes="(max-width: 800px) 100vw, 1180px"
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
