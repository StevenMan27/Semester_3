import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ParallaxHero({ children, className = '' }: { children: ReactNode; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className={`relative overflow-x-clip ${className}`}>
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute -top-24 end-[4%] h-[380px] w-[420px] rounded-[42px] opacity-80"
          style={{
            background: 'radial-gradient(circle at 35% 35%, var(--mesh-1), transparent 70%)',
            transform: 'rotate(-6deg)',
          }}
        />
        <div
          className="absolute bottom-0 start-[6%] h-[280px] w-[360px] rounded-[36px] opacity-80"
          style={{
            background: 'radial-gradient(circle at 60% 45%, var(--mesh-2), transparent 70%)',
            transform: 'rotate(5deg)',
          }}
        />
      </div>
      {children}
    </section>
  );
}
