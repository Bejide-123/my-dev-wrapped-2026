import { useEffect, useRef, useState } from 'react';
import { FastForward, Play, RotateCcw, ShieldCheck, Terminal } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function BossFightChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.bossFight;

  const [activeIndex, setActiveIndex] = useState<number>(-1); // -1 = idle
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);
    return () => {
      stopTimer();
      ctx.revert();
    };
  }, [reducedMotion]);

  const startRecovery = () => {
    stopTimer();
    if (reducedMotion) {
      setActiveIndex(data.stages.length - 1);
      setRunning(false);
      return;
    }
    setActiveIndex(0);
    setRunning(true);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= data.stages.length) {
        stopTimer();
        setRunning(false);
      } else {
        setActiveIndex(step);
      }
    }, 680);
  };

  const stepForward = () => {
    stopTimer();
    setRunning(false);
    setActiveIndex((prev) => Math.min(data.stages.length - 1, prev + 1));
  };

  const resetTerminal = () => {
    stopTimer();
    setRunning(false);
    setActiveIndex(-1);
  };

  const completed = activeIndex >= data.stages.length - 1;

  return (
    <section
      id="boss-fight"
      ref={sectionRef}
      className="relative bg-[#070A08] text-[#E6F4EA] py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#1CFF6A] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Dramatic Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#1CFF6A]/35 pb-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#FF554A]">
              {data.act} · {data.period}
            </p>
            <h2 className="font-display font-black leading-[0.85] tracking-[-0.02em] mt-3 text-[clamp(4rem,13vw,11rem)] text-[#1CFF6A]">
              <span className="text-[#1CFF6A]/25 mr-3">{data.chapterNumber}</span>
              {data.title}
            </h2>
            <p className="font-mono-tech text-sm sm:text-base text-[#E6F4EA] mt-3">
              {data.subtitle}
            </p>
          </div>
          <div className="lg:col-span-4 space-y-3 text-sm text-[#E6F4EA]/80" data-reveal>
            <p className="font-bold text-[#E6F4EA]">“{data.opening}”</p>
          </div>
        </div>

        {/* Situation */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4" data-reveal>
          {data.situation.map((item, idx) => (
            <div
              key={item}
              className={`p-5 border ${
                idx === 1
                  ? 'border-[#FF554A]/65 bg-[#1B0D0C]'
                  : 'border-[#1CFF6A]/25 bg-[#0E1410]'
              }`}
            >
              <span
                className={`font-mono-tech text-[11px] font-bold block mb-2 ${
                  idx === 1 ? 'text-[#FF554A]' : 'text-[#1CFF6A]'
                }`}
              >
                0{idx + 1} · {idx === 1 ? 'CONSTRAINT' : 'CONTEXT'}
              </span>
              <p className="text-sm leading-relaxed text-[#E6F4EA]/90">{item}</p>
            </div>
          ))}
        </div>

        {/* Signature Interaction: Terminal Recovery Sequence */}
        <div className="mt-12 border-2 border-[#1CFF6A] bg-[#0B0F0C]" data-reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#101812] border-b border-[#1CFF6A]/35">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#1CFF6A]">
              <Terminal className="w-4 h-4" aria-hidden="true" />
              <span>RECOVERY SEQUENCE SIMULATOR</span>
            </div>
            <span className="font-mono-tech text-[11px] text-[#E6F4EA]/60">
              Explanatory illustration — no real credentials or raw DB output
            </span>
          </div>

          <div className="p-4 sm:p-5 border-b border-[#1CFF6A]/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={startRecovery}
                disabled={running}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1CFF6A] text-[#070A08] font-mono-tech text-xs font-black uppercase tracking-wider hover:bg-[#C8FF00] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {running ? 'Running Recovery...' : completed ? 'Replay Recovery' : 'Start Recovery'}
              </button>
              <button
                type="button"
                onClick={stepForward}
                disabled={completed}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#1CFF6A]/45 text-[#1CFF6A] font-mono-tech text-xs font-bold hover:bg-[#1CFF6A]/10 disabled:opacity-35 transition-colors cursor-pointer"
              >
                <FastForward className="w-3.5 h-3.5" />
                Step
              </button>
              {activeIndex >= 0 && (
                <button
                  type="button"
                  onClick={resetTerminal}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 border border-[#E6F4EA]/25 text-[#E6F4EA]/75 font-mono-tech text-xs hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>

            <span className="font-mono-tech text-xs text-[#E6F4EA]/70">
              Stage {Math.max(0, activeIndex + 1)} / {data.stages.length}
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-[#152119]">
            <div
              className="h-full bg-[#1CFF6A] transition-all duration-300"
              style={{
                width: `${((activeIndex + 1) / data.stages.length) * 100}%`,
              }}
            />
          </div>

          {/* Stage log */}
          <div className="p-5 md:p-7 space-y-3 min-h-[260px]">
            {activeIndex === -1 && (
              <div className="py-14 text-center">
                <p className="font-mono-tech text-sm text-[#1CFF6A]">
                  $ ready_to_recover --preserve-production-data
                </p>
                <p className="text-xs text-[#E6F4EA]/60 mt-2">
                  Press <strong>Start Recovery</strong> to walk through all eight recovery stages, or use{' '}
                  <strong>Step</strong> to inspect each milestone manually.
                </p>
              </div>
            )}

            {data.stages.slice(0, activeIndex + 1).map((stage) => (
              <div
                key={stage.id}
                className={`p-4 border font-mono-tech text-xs ${
                  stage.tone === 'warn'
                    ? 'border-[#FF554A]/45 bg-[#170F0F]'
                    : stage.tone === 'done'
                    ? 'border-[#1CFF6A] bg-[#0F2115]'
                    : 'border-[#1CFF6A]/25 bg-[#0E1510]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[#E6F4EA]">
                    [{stage.code}] {stage.title}
                  </span>
                  <span
                    className={`px-2 py-0.5 font-bold ${
                      stage.tone === 'warn'
                        ? 'bg-[#FF554A] text-[#070A08]'
                        : 'bg-[#1CFF6A] text-[#070A08]'
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-xs text-[#E6F4EA]/80">{stage.explanation}</p>
                <div className="mt-2.5 space-y-1 text-[11px] text-[#1CFF6A]/90">
                  {stage.lines.map((line) => (
                    <div key={line}>&gt; {line}</div>
                  ))}
                </div>
              </div>
            ))}

            {completed && (
              <div className="mt-6 p-5 bg-[#1CFF6A] text-[#070A08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <div className="font-mono-tech text-xs sm:text-sm font-black space-y-0.5">
                    {data.outcome.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
                <span className="font-display text-3xl sm:text-4xl font-black leading-none">
                  NO DATA LOST.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Reflection */}
        <div className="mt-14 pt-8 border-t border-[#1CFF6A]/25 max-w-3xl" data-reveal>
          <p className="font-display text-3xl sm:text-5xl font-black leading-[1.0] text-[#E6F4EA]">
            {data.conclusion[0]}
          </p>
          <p className="mt-4 text-base sm:text-lg text-[#E6F4EA]/80 leading-relaxed">
            {data.conclusion[1]}
          </p>
        </div>
      </div>
    </section>
  );
}
