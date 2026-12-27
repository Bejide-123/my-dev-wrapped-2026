import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { DraggableSticker } from '../components/DraggableSticker';
import { SlidingWindowDemo } from '../components/SlidingWindowDemo';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function DsaChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.dsa;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="dsa"
      ref={sectionRef}
      className="relative bg-[#FF551A] text-[#111111] py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#111111] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#111111] pb-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#111111]/75">
              {data.act} · {data.period} · Language: {data.language}
            </p>
            <h2 className="font-display font-black leading-[0.86] tracking-[-0.02em] mt-3 text-[clamp(4rem,13vw,11rem)]">
              <span className="text-[#111111]/25 mr-3">{data.chapterNumber}</span>
              {data.title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-4" data-reveal>
            <p className="text-lg font-bold">{data.theme}</p>
            <DraggableSticker
              label="IF vs WHILE"
              sublabel="The August boss"
              bg="#111111"
              text="#FFD83B"
              rotation={-3}
            />
          </div>
        </div>

        {/* Opening narrative + Challenge */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5" data-reveal>
            <p className="font-display text-3xl sm:text-4xl font-bold leading-[1.06] text-balance">
              {data.opening}
            </p>
            <div className="p-6 bg-[#111111] text-[#F4F1EA]">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#FF551A]">
                Biggest Challenge
              </p>
              <h3 className="font-display text-4xl font-black mt-2 text-[#FFD83B]">
                {data.challengeHeadline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#F4F1EA]/85 leading-relaxed">
                {data.challengeBody}
              </p>
              <p className="mt-4 font-mono-tech text-xs text-[#F4F1EA]/65 border-t border-[#F4F1EA]/15 pt-3">
                Problems that pushed me: {data.problems.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6" data-reveal>
            <div className="bg-[#F4F1EA] border-2 border-[#111111] p-6">
              <p className="font-mono-tech text-xs font-bold uppercase text-[#111111]/65">
                The Biggest Enemy
              </p>
              <p className="font-display text-4xl sm:text-5xl font-black mt-2 leading-none">
                {data.enemy}
              </p>
            </div>

            <div className="bg-[#C8FF00] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-6">
              <p className="font-mono-tech text-xs font-bold uppercase text-[#111111]/70">
                The Milestone
              </p>
              <p className="font-display text-4xl sm:text-5xl font-black mt-2 leading-none">
                {data.milestone}
              </p>
              <p className="mt-4 text-sm sm:text-base font-medium text-[#111111]/90">
                {data.conclusion}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Learning Progression Track */}
        <div className="mt-16 pt-10 border-t-2 border-[#111111]" data-reveal>
          <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111111]/75 mb-5">
            Learning Progression — Still Learning, Not Claiming Mastery
          </p>
          <div className="flex flex-wrap items-stretch gap-2.5">
            {data.progression.map((topic, idx) => (
              <div key={topic.name} className="flex items-center gap-2.5">
                <div
                  className={`px-4 py-3 border-2 border-[#111111] ${
                    topic.status === 'Humbled by'
                      ? 'bg-[#111111] text-[#FFD83B]'
                      : 'bg-[#F4F1EA] text-[#111111]'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] opacity-65">
                    {String(idx + 1).padStart(2, '0')} · {topic.status}
                  </div>
                  <div className="font-bold text-sm mt-0.5 whitespace-nowrap">{topic.name}</div>
                </div>
                {idx < data.progression.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#111111]/60 shrink-0 hidden sm:block" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Sliding Window Arena */}
        <div className="mt-14" data-reveal>
          <SlidingWindowDemo />
        </div>
      </div>
    </section>
  );
}
