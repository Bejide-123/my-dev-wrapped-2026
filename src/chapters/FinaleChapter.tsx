import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronRight, ExternalLink, LockOpen, RotateCcw, Share2, Target } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface FinaleChapterProps {
  onReplay: () => void;
  onShare: () => void;
}

export function FinaleChapter({ onReplay, onShare }: FinaleChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const finalTextRef = useRef<HTMLDivElement>(null);
  const confettiFiredRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.finale;

  const [selectedLevelId, setSelectedLevelId] = useState<string>(data.levels[0].id);
  const [inspectedIds, setInspectedIds] = useState<string[]>([data.levels[0].id]);

  const activeLevel = data.levels.find((l) => l.id === selectedLevelId) || data.levels[0];

  const handleSelectLevel = (id: string) => {
    setSelectedLevelId(id);
    setInspectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  // Fire subtle confetti strictly once when reaching the final message
  useEffect(() => {
    const target = finalTextRef.current;
    if (!target || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !confettiFiredRef.current) {
          confettiFiredRef.current = true;
          confetti({
            particleCount: 95,
            spread: 80,
            origin: { y: 0.7 },
            colors: ['#C8FF00', '#FFD83B', '#0D0D0D', '#F4F1EA'],
            disableForReducedMotion: true,
          });
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      id="finale"
      ref={sectionRef}
      className="relative bg-[#C8FF00] text-[#0D0D0D] border-t-4 border-[#0D0D0D] overflow-x-clip"
    >
      {/* Unlockable 2027 Roadmap */}
      <div className="max-w-[1440px] mx-auto py-20 md:py-28 px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#0D0D0D] pb-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#0D0D0D]/75">
              {data.chapterNumber} · Goals & Planned Milestones
            </p>
            <h2 className="font-display font-black leading-[0.84] tracking-[-0.025em] mt-3 text-[clamp(4.2rem,13vw,11rem)]">
              {data.title}
            </h2>
          </div>
          <div className="lg:col-span-4" data-reveal>
            <p className="text-base font-medium leading-relaxed text-[#0D0D0D]/90">
              {data.opening}
            </p>
          </div>
        </div>

        {/* Interactive Level Progression */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" data-reveal>
          <div className="lg:col-span-5 flex flex-col gap-2.5" role="tablist" aria-label="2027 Roadmap Levels">
            {data.levels.map((level) => {
              const isActive = level.id === activeLevel.id;
              const isInspected = inspectedIds.includes(level.id);
              return (
                <button
                  key={level.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectLevel(level.id)}
                  className={`focus-dark p-4 text-left border-2 border-[#0D0D0D] flex items-center justify-between gap-4 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0D0D0D] text-[#C8FF00] shadow-[6px_6px_0px_#FFD83B]'
                      : 'bg-[#F4F1EA] text-[#0D0D0D] hover:bg-[#FFD83B]'
                  }`}
                >
                  <div>
                    <span className="font-mono-tech text-[11px] font-bold opacity-70 block">
                      {level.code} · {level.timeframe}
                    </span>
                    <span className="font-display text-3xl font-black leading-none mt-1 block">
                      {level.title}
                    </span>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5">
                    {isInspected && !isActive && (
                      <LockOpen className="w-4 h-4 opacity-50" aria-hidden="true" />
                    )}
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#0D0D0D] text-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[8px_8px_0px_#0D0D0D] p-6 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F4F1EA]/15">
                <span className="font-mono-tech text-xs font-bold text-[#FFD83B]">
                  {activeLevel.code} · PLANNED GOAL
                </span>
                <span className="font-mono-tech text-xs text-[#F4F1EA]/60">
                  {activeLevel.timeframe}
                </span>
              </div>

              <h3 className="font-display text-5xl sm:text-6xl font-black text-[#C8FF00] mt-4 leading-none">
                {activeLevel.title}
              </h3>

              {activeLevel.sequenceNote && (
                <p className="mt-4 p-3.5 bg-[#FFD83B] text-[#0D0D0D] font-bold text-sm">
                  Priority order: {activeLevel.sequenceNote}
                </p>
              )}

              <div className="mt-6 space-y-5">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F4F1EA]/55 mb-2">
                    Learning Objectives (Planned)
                  </p>
                  <ul className="space-y-2">
                    {activeLevel.objectives.map((obj) => (
                      <li key={obj} className="text-sm sm:text-base text-[#F4F1EA]/90 flex gap-2.5">
                        <span className="font-mono-tech text-[#C8FF00]">→</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F4F1EA]/55 mb-2">
                    Technologies Involved
                  </p>
                  <p className="font-mono-tech text-xs sm:text-sm text-[#FFD83B]">
                    {activeLevel.technologies.join(' · ')}
                  </p>
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F4F1EA]/55 mb-2">
                    Planned Projects & Milestones
                  </p>
                  <ul className="space-y-1.5">
                    {activeLevel.plannedProjects.map((proj) => (
                      <li key={proj} className="text-sm text-[#F4F1EA]/85 flex gap-2.5">
                        <span className="font-mono-tech text-[#FFD83B]">—</span>
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#F4F1EA]/15">
              <p className="text-xs sm:text-sm text-[#F4F1EA]/75 italic">
                Why it matters: {activeLevel.whyItMatters}
              </p>
            </div>
          </div>
        </div>

        {/* Destination Block */}
        <div
          className="mt-10 p-6 md:p-8 bg-[#FFD83B] border-2 border-[#0D0D0D] flex flex-col md:flex-row md:items-center justify-between gap-4"
          data-reveal
        >
          <div className="flex items-start gap-4">
            <Target className="w-8 h-8 shrink-0 mt-1 text-[#0D0D0D]" aria-hidden="true" />
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/70">
                Destination
              </p>
              <p className="font-display text-3xl sm:text-5xl font-black leading-none text-[#0D0D0D] mt-1">
                {data.destination}
              </p>
            </div>
          </div>
          <p className="font-mono-tech text-xs text-[#0D0D0D]/75 max-w-xs">
            {data.destinationDisclaimer}
          </p>
        </div>

        {/* Playful 2026 Events & Hackathons Confession */}
        <div
          className="mt-6 p-6 md:p-8 bg-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[8px_8px_0px_#0D0D0D] flex flex-col md:flex-row md:items-center justify-between gap-4"
          data-reveal
        >
          <div>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#FF551A]">
              {data.eventsConfession.label}
            </p>
            <p className="font-display text-4xl sm:text-5xl font-black leading-none text-[#0D0D0D] mt-1.5">
              {data.eventsConfession.headline}
            </p>
          </div>
          <p className="text-sm sm:text-base font-medium text-[#0D0D0D]/85 max-w-md leading-relaxed">
            {data.eventsConfession.body}
          </p>
        </div>
      </div>

      {/* THE FINAL MESSAGE */}
      <div
        ref={finalTextRef}
        className="bg-[#0D0D0D] text-[#F4F1EA] py-24 md:py-36 px-5 md:px-10 lg:px-16 border-t-4 border-[#0D0D0D]"
      >
        <div className="max-w-[1440px] mx-auto text-center">
          <p className="font-mono-tech text-xs tracking-widest uppercase text-[#C8FF00] mb-6">
            End of Archive
          </p>

          <h2
            className="font-display font-black leading-[0.86] tracking-[-0.03em] text-[#F4F1EA]"
            style={{ fontSize: 'clamp(3.6rem, 11vw, 10rem)' }}
          >
            <span className="block">{data.finalLines[0]}</span>
            <span className="block text-[#C8FF00] mt-2">{data.finalLines[1]}</span>
          </h2>

          <p className="mt-8 text-base sm:text-lg text-[#F4F1EA]/75">{data.thanks}</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F4F1EA] text-[#0D0D0D] text-sm font-black uppercase tracking-wider hover:bg-[#FFD83B] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Replay the Archive
            </button>
            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C8FF00] text-[#0D0D0D] text-sm font-black uppercase tracking-wider hover:bg-[#FFD83B] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Share This Archive
            </button>
          </div>

          {(ARCHIVE_DATA.wrappedLinks.spotifyUrl || ARCHIVE_DATA.wrappedLinks.githubUrl) && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 font-mono-tech text-xs">
              {ARCHIVE_DATA.wrappedLinks.githubUrl && (
                <a
                  href={ARCHIVE_DATA.wrappedLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F4F1EA]/85 underline underline-offset-4 hover:text-[#C8FF00]"
                >
                  GitHub Wrapped <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {ARCHIVE_DATA.wrappedLinks.spotifyUrl && (
                <a
                  href={ARCHIVE_DATA.wrappedLinks.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F4F1EA]/85 underline underline-offset-4 hover:text-[#1CFF6A]"
                >
                  Spotify Wrapped <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
