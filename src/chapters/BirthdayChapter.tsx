import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowDown, Flame, Power, RotateCcw } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { DraggableSticker } from '../components/DraggableSticker';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

const BALLOONS = [
  { id: 'b1', left: '4%', color: '#0052FF', size: 54, delay: '0s', duration: '6.5s' },
  { id: 'b2', left: '16%', color: '#1CFF6A', size: 46, delay: '0.8s', duration: '7.2s' },
  { id: 'b3', left: '80%', color: '#C8FF00', size: 56, delay: '0.4s', duration: '6.8s' },
  { id: 'b4', left: '91%', color: '#FF551A', size: 48, delay: '1.2s', duration: '7.6s' },
];

export function BirthdayChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.birthdayChapter;

  const [editorOffline, setEditorOffline] = useState(false);
  const [candleLit, setCandleLit] = useState(true);
  const confettiFiredRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);

    if (reducedMotion) {
      setEditorOffline(true);
      return () => ctx.revert();
    }

    // Minimize code editor as visitor scrolls into the birthday interlude
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEditorOffline(true);
          if (!confettiFiredRef.current) {
            confettiFiredRef.current = true;
            confetti({
              particleCount: 70,
              spread: 85,
              origin: { y: 0.55 },
              colors: ['#FFD83B', '#FF551A', '#0052FF', '#1CFF6A', '#C8FF00'],
              disableForReducedMotion: true,
            });
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleBlowOut = () => {
    if (!candleLit) return;
    setCandleLit(false);
    if (!reducedMotion) {
      confetti({
        particleCount: 85,
        spread: 95,
        origin: { y: 0.6 },
        colors: ['#FFD83B', '#FF551A', '#0052FF', '#1CFF6A', '#F4F1EA'],
        disableForReducedMotion: true,
      });
    }
  };

  return (
    <section
      id="birthday"
      ref={sectionRef}
      className="relative bg-[#FFD83B] text-[#0D0D0D] py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#0D0D0D] overflow-hidden"
    >
      {/* Floating flat balloons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {BALLOONS.map((b) => (
          <div
            key={b.id}
            className={reducedMotion ? 'absolute bottom-16 opacity-35' : 'absolute -bottom-8 opacity-85 animate-balloon'}
            style={{
              left: b.left,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          >
            <svg width={b.size} height={b.size * 1.45} viewBox="0 0 60 90">
              <ellipse cx="30" cy="30" rx="22" ry="26" fill={b.color} stroke="#0D0D0D" strokeWidth="3" />
              <polygon points="26,56 34,56 30,62" fill="#0D0D0D" />
              <path d="M30 62 Q 24 74 30 88" fill="none" stroke="#0D0D0D" strokeWidth="2" />
            </svg>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Code Editor Shutting Down -> DEVELOPER OFFLINE banner */}
        <div className="mb-10 flex flex-col items-center gap-3" data-reveal>
          <div
            className={`w-full max-w-xl bg-[#0D0D0D] text-[#F4F1EA] border-2 border-[#0D0D0D] px-4 py-3 flex items-center justify-between gap-3 transition-all duration-700 ${
              editorOffline ? 'scale-95 opacity-75' : 'scale-100 opacity-100'
            }`}
          >
            <span className="font-mono-tech text-xs truncate">
              {editorOffline ? 'editor.exe — minimized for birthday' : 'editor.exe — active session'}
            </span>
            <button
              type="button"
              onClick={() => setEditorOffline((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FF551A] text-[#0D0D0D] font-mono-tech text-[10px] font-bold uppercase cursor-pointer whitespace-nowrap shrink-0"
            >
              <Power className="w-3 h-3" />
              {editorOffline ? 'Minimized' : 'Close Editor'}
            </button>
          </div>

          <div
            className={`inline-flex items-center gap-2 px-5 py-2 bg-[#0D0D0D] text-[#1CFF6A] font-mono-tech text-xs sm:text-sm font-black tracking-widest border-2 border-[#0D0D0D] transition-all duration-500 ${
              editorOffline ? 'opacity-100 translate-y-0' : 'opacity-40 -translate-y-1'
            }`}
          >
            <span className="inline-block w-2.5 h-2.5 bg-[#FF551A]" aria-hidden="true" />
            {data.offlineBanner}
          </div>
        </div>

        {/* Big JULY 12 Title */}
        <div className="text-center border-b-2 border-[#0D0D0D] pb-10" data-reveal>
          <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/75">
            {data.chapterNumber} · {data.act}
          </p>
          <div
            className="font-display font-black leading-[0.82] tracking-[-0.03em] text-[#FF551A] mt-2 select-none"
            style={{
              fontSize: 'clamp(4.5rem, 17vw, 13.5rem)',
              WebkitTextStroke: '3px #0D0D0D',
            }}
          >
            {data.dateLabel}
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black mt-3 text-[#0D0D0D]">
            {data.title}
          </h2>
        </div>

        {/* Stickers + Story + Interactive Cake */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Story Copy */}
          <div className="lg:col-span-5 space-y-4" data-reveal>
            {data.story.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={
                  idx === 0
                    ? 'font-display text-3xl sm:text-4xl font-bold leading-[1.05] text-[#0D0D0D]'
                    : idx === data.story.length - 1
                    ? 'text-base sm:text-lg font-bold text-[#0D0D0D]'
                    : 'text-base leading-relaxed text-[#0D0D0D]/90'
                }
              >
                {paragraph}
              </p>
            ))}

            {/* Draggable celebratory stickers */}
            <div className="pt-5 flex flex-wrap gap-3">
              {data.stickers.map((s) => (
                <DraggableSticker
                  key={s.label}
                  label={s.label}
                  bg={s.bg}
                  text={s.text}
                  rotation={s.rotation}
                />
              ))}
            </div>
          </div>

          {/* Center Interactive Birthday Cake */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center" data-reveal>
            <div className="w-full max-w-md bg-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[10px_10px_0px_#0D0D0D] p-6 sm:p-8 text-center">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0D0D0D]/70 mb-4">
                {candleLit ? data.cakePrompt : 'Candle out!'}
              </p>

              <button
                type="button"
                onClick={candleLit ? handleBlowOut : () => setCandleLit(true)}
                aria-label={
                  candleLit
                    ? 'Birthday cake with lit candle. Tap or press enter to blow out the candle.'
                    : 'Birthday cake with blown-out candle. Tap or press enter to relight it.'
                }
                className="focus-dark block mx-auto cursor-pointer group"
              >
                <svg
                  viewBox="0 0 260 220"
                  className="w-56 sm:w-64 h-auto mx-auto"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Plate */}
                  <ellipse cx="130" cy="196" rx="108" ry="14" fill="#0D0D0D" />
                  <ellipse cx="130" cy="191" rx="104" ry="12" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3" />

                  {/* Bottom cake tier */}
                  <rect x="44" y="136" width="172" height="54" rx="4" fill="#0052FF" stroke="#0D0D0D" strokeWidth="4" />
                  {/* Frosting strip */}
                  <rect x="44" y="136" width="172" height="16" fill="#C8FF00" stroke="#0D0D0D" strokeWidth="3" />

                  {/* Top cake tier */}
                  <rect x="70" y="92" width="120" height="44" rx="4" fill="#FF551A" stroke="#0D0D0D" strokeWidth="4" />
                  <path
                    d="M70 92 H190 V108 Q175 118 160 108 Q145 118 130 108 Q115 118 100 108 Q85 118 70 108 Z"
                    fill="#F4F1EA"
                    stroke="#0D0D0D"
                    strokeWidth="3"
                  />

                  {/* Sprinkles (flat rects) */}
                  <rect x="92" y="164" width="14" height="5" fill="#FFD83B" transform="rotate(-12 92 164)" />
                  <rect x="132" y="170" width="14" height="5" fill="#C8FF00" transform="rotate(14 132 170)" />
                  <rect x="172" y="160" width="14" height="5" fill="#FF551A" transform="rotate(-8 172 160)" />
                  <rect x="66" y="172" width="12" height="5" fill="#F4F1EA" transform="rotate(10 66 172)" />

                  {/* Candle */}
                  <rect x="122" y="52" width="16" height="40" fill="#FFD83B" stroke="#0D0D0D" strokeWidth="3" />
                  <line x1="122" y1="64" x2="138" y2="58" stroke="#0D0D0D" strokeWidth="2.5" />
                  <line x1="122" y1="78" x2="138" y2="72" stroke="#0D0D0D" strokeWidth="2.5" />
                  {/* Wick */}
                  <line x1="130" y1="52" x2="130" y2="44" stroke="#0D0D0D" strokeWidth="3" />

                  {/* Flame or Smoke puffs */}
                  {candleLit ? (
                    <g className={reducedMotion ? '' : 'animate-flame'} style={{ transformOrigin: '130px 44px' }}>
                      <path
                        d="M130 14 C144 28 142 44 130 44 C118 44 116 28 130 14 Z"
                        fill="#FF551A"
                        stroke="#0D0D0D"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M130 24 C136 31 135 40 130 40 C125 40 124 31 130 24 Z"
                        fill="#FFD83B"
                      />
                    </g>
                  ) : (
                    <g>
                      <circle cx="130" cy="34" r="6" fill="#0D0D0D" fillOpacity="0.2" />
                      <circle cx="138" cy="22" r="8" fill="#0D0D0D" fillOpacity="0.14" />
                      <circle cx="122" cy="14" r="5" fill="#0D0D0D" fillOpacity="0.1" />
                    </g>
                  )}
                </svg>
              </button>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {candleLit ? (
                  <button
                    type="button"
                    onClick={handleBlowOut}
                    className="focus-dark inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D0D0D] text-[#FFD83B] text-xs font-black uppercase tracking-wider hover:bg-[#FF551A] hover:text-[#0D0D0D] transition-colors cursor-pointer"
                  >
                    <Flame className="w-4 h-4" />
                    Blow Out Candle
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCandleLit(true)}
                    className="focus-dark inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D0D0D] text-[#C8FF00] text-xs font-black uppercase tracking-wider hover:bg-[#0052FF] hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Relight Candle
                  </button>
                )}
              </div>

              {!candleLit && (
                <p className="mt-4 font-mono-tech text-xs font-bold text-[#0D0D0D]" role="status">
                  {data.cakeBlownMessage}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Transition back to normal archive / DSA */}
        <div className="mt-16 pt-8 border-t-2 border-[#0D0D0D] flex flex-wrap items-center justify-between gap-4" data-reveal>
          <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0D0D0D]/80">
            Break over. Back to the code editor in August.
          </p>
          <button
            type="button"
            onClick={() => document.getElementById('dsa')?.scrollIntoView({ behavior: 'smooth' })}
            className="focus-dark inline-flex items-center gap-2 px-4 py-2 bg-[#0D0D0D] text-[#F4F1EA] text-xs font-bold hover:bg-[#FF551A] hover:text-[#0D0D0D] transition-colors cursor-pointer"
          >
            Continue to Chapter 05: DSA <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
