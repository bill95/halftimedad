'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from '@/components/motion/Reveal';
import { useScrollProgress } from '@/components/motion/useScrollProgress';

const STOPS = [
  { n: '01', when: 'Available now', title: 'The founding experience', body: 'The weekly check-in, the full library, The Script, and a direct line to Bill. Reply to any email and it reaches him.' },
  { n: '02', when: 'Before launch', title: 'Built with founders', body: 'New plays and scripts as they are written, and a real say in what gets built next.' },
  { n: '03', when: 'January 31, 2027', title: 'Public doors open', body: 'The complete member experience launches. Founding pricing stays locked while membership remains active.' },
];

/**
 * The road to launch, drawn as the reader scrolls. HalfTimeDad's version of
 * the Free Range Dad trail: a line runs through the three stop numbers and a
 * lime marker travels it, lighting each stop as it arrives.
 */
export default function RoadmapRoute() {
  const list = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const draw = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const stops = useRef<(HTMLSpanElement | null)[]>([]);
  const geo = useRef({ top: 0, height: 0, at: [] as number[] });
  const [reached, setReached] = useState(0);

  // Measure where the stop numbers sit so the line runs centre to centre.
  useEffect(() => {
    const measure = () => {
      const box = list.current?.getBoundingClientRect();
      if (!box) return;
      const centres = stops.current.map((s) => {
        const r = s!.getBoundingClientRect();
        return r.top - box.top + r.height / 2;
      });
      const top = centres[0];
      const height = centres[centres.length - 1] - top;
      geo.current = { top, height, at: centres.map((c) => (c - top) / height) };
      if (line.current) {
        line.current.style.top = `${top}px`;
        line.current.style.height = `${height}px`;
        const first = stops.current[0]!.getBoundingClientRect();
        line.current.style.left = `${first.left - box.left + first.width / 2}px`;
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useScrollProgress(list, (p) => {
    // Lead the reader slightly, like the FRD trail: finish before the list leaves.
    const t = Math.min(1, Math.max(0, (p - 0.18) * 1.9));
    if (draw.current) draw.current.style.transform = `scaleY(${t.toFixed(4)})`;
    if (marker.current) {
      marker.current.style.top = `${(t * 100).toFixed(2)}%`;
      marker.current.style.opacity = t > 0.005 ? '1' : '0';
    }
    const count = geo.current.at.filter((a) => t >= a - 0.001).length;
    setReached((prev) => (prev === count ? prev : count));
  });

  return (
    <div ref={list} className="roadmap-list roadmap-route">
      <div ref={line} className="route-line" aria-hidden="true">
        <div ref={draw} className="route-draw" />
        <div ref={marker} className="route-marker" />
      </div>
      {STOPS.map((s, i) => (
        <article key={s.n} className={i < reached ? 'is-reached' : undefined}>
          <span ref={(el) => { stops.current[i] = el; }}>{s.n}</span>
          <Reveal delay={100}>
            <p className="kicker">{s.when}</p>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
