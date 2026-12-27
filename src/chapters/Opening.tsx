import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from '../animations/gsapHelpers';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Opening() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-year-char]', {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power4.out',
      });
      gsap.from('[data-opening-meta]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.4,
        ease: 'power3.out',
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({ x: nx * 18, y: ny * 12 });
  };

  const yearChars = ARCHIVE_DATA.opening.year.split('');

  return (
    <section
      id="opening"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCursorOffset({ x: 0, y: 0 })}
      className="relative min-h-[100svh] bg-[#0D0D0D] editorial-grid-dark text-[#F4F1EA] flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-5 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Discreet top identity line */}
      <div
        data-opening-meta
        className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/15 pb-4"
      >
        <p className="font-mono-tech text-xs text-[#F4F1EA]/75 tracking-wide">
          {ARCHIVE_DATA.person.name} <span className="mx-2 text-[#F4F1EA]/35">/</span>{' '}
          {ARCHIVE_DATA.person.role} <span className="mx-2 text-[#F4F1EA]/35">/</span>{' '}
          {ARCHIVE_DATA.person.location}
        </p>
        <p className="font-mono-tech text-xs text-[#C8FF00] tracking-wider">
          THE 2026 ARCHIVE
        </p>
      </div>

      {/* Massive centerpiece year */}
      <div className="max-w-[1440px] w-full mx-auto my-auto py-8">
        <div className="overflow-hidden">
          <h1
            className="font-display font-black leading-[0.82] tracking-[-0.03em] text-[#F4F1EA] select-none flex items-baseline"
            style={{ fontSize: 'clamp(7.5rem, 26vw, 24rem)' }}
          >
            {yearChars.map((ch, i) => {
              const depth = i % 2 === 0 ? 1 : -0.7;
              return (
                <span
                  key={`${ch}-${i}`}
                  data-year-char
                  className={`inline-block transition-transform duration-200 ease-out ${
                    ch === '.' ? 'text-[#C8FF00]' : ''
                  }`}
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transform: `translate3d(${cursorOffset.x * depth}px, ${cursorOffset.y * depth}px, 0)`,
                        }
                  }
                >
                  {ch}
                </span>
              );
            })}
          </h1>
        </div>

        <div className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6" data-opening-meta>
            <p className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[0.95] text-[#FFD83B] text-balance">
              {ARCHIVE_DATA.opening.tagline}
            </p>
          </div>
          <div className="lg:col-span-4" data-opening-meta>
            <p className="text-base md:text-lg text-[#F4F1EA]/80 leading-relaxed max-w-md">
              {ARCHIVE_DATA.opening.subtext}
            </p>
            <p className="mt-3 font-mono-tech text-xs text-[#F4F1EA]/55">
              {ARCHIVE_DATA.person.university}
            </p>
          </div>
          <div className="lg:col-span-2 flex lg:justify-end" data-opening-meta>
            <div
              className={`w-24 h-24 sm:w-28 sm:h-28 border-2 border-[#C8FF00] bg-[#0D0D0D] shadow-[5px_5px_0px_#FFD83B] overflow-hidden shrink-0 ${
                reducedMotion ? '' : 'animate-logo-bob'
              }`}
            >
              <img
                src={ARCHIVE_DATA.brandAssets.logo}
                alt={ARCHIVE_DATA.brandAssets.logoAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll invitation */}
      <div
        data-opening-meta
        className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/15 pt-5"
      >
        <button
          type="button"
          onClick={() => {
            document.getElementById('loading')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-3 text-sm font-bold text-[#F4F1EA] hover:text-[#C8FF00] transition-colors cursor-pointer group"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 bg-[#C8FF00] text-[#0D0D0D] group-hover:translate-y-0.5 transition-transform">
            <ArrowDown className="w-4 h-4" />
          </span>
          {ARCHIVE_DATA.opening.instruction}
        </button>

        <p className="font-mono-tech text-xs text-[#F4F1EA]/55">
          10 Chapters · Interactive edition
        </p>
      </div>
    </section>
  );
}
