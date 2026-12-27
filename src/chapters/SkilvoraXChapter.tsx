import { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileText, Layers, RotateCw } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { DraggableSticker } from '../components/DraggableSticker';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function SkilvoraXChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.skilvorax;

  // PDF Platform stacking windows state
  const [windowOrder, setWindowOrder] = useState<string[]>(
    data.pdfPlatform.features.map((f) => f.id)
  );
  const [appliedFeatures, setAppliedFeatures] = useState<Record<string, boolean>>({});
  const activeFeatureId = windowOrder[windowOrder.length - 1];

  // HomeSpot flip cards state
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  const bringToFront = (id: string) => {
    setWindowOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const cycleNextWindow = () => {
    setWindowOrder((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const toggleCardFlip = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeFeature =
    data.pdfPlatform.features.find((f) => f.id === activeFeatureId) ||
    data.pdfPlatform.features[0];

  return (
    <section
      id="skilvorax"
      ref={sectionRef}
      className="relative bg-[#FFD83B] text-[#111111] editorial-grid-light py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#111111] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Chapter header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#111111] pb-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#111111]/75">
              {data.act} · {data.period}
            </p>
            <h2 className="font-display font-black leading-[0.86] tracking-[-0.02em] mt-3 text-[#111111] text-[clamp(4rem,13vw,11rem)]">
              <span className="text-[#111111]/25 mr-3">{data.chapterNumber}</span>
              {data.title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-4" data-reveal>
            <p className="text-lg font-bold leading-snug text-[#111111] max-w-xs">
              {data.theme}
            </p>
            <DraggableSticker
              label="MAR → OCT 2026"
              sublabel="Frontend Intern"
              bg="#F4F1EA"
              text="#111111"
              rotation={3}
            />
          </div>
        </div>

        {/* Opening narrative */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6" data-reveal>
            <p className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] text-[#111111] text-balance">
              “{data.opening}”
            </p>
          </div>
          <div className="lg:col-span-6 space-y-4 text-base leading-relaxed text-[#111111]/90" data-reveal>
            {data.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="font-mono-tech text-xs pt-2 text-[#111111]/75">
              Tools used: {data.tools.join(' · ')}
            </p>
          </div>
        </div>

        {/* PROJECT 01 — THE PDF PLATFORM (Stacking Document Windows) */}
        <div className="mt-20 pt-12 border-t-2 border-[#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5" data-reveal>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111111]/70">
                Interactive Workspace · Feature Preview
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-black mt-2 leading-none">
                {data.pdfPlatform.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#111111]/90">
                {data.pdfPlatform.narrative}
              </p>

              {/* Accessible window selector tabs */}
              <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="PDF Platform features">
                {data.pdfPlatform.features.map((feat) => {
                  const isActive = feat.id === activeFeatureId;
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => bringToFront(feat.id)}
                      className={`focus-dark px-3.5 py-2 text-xs font-bold border-2 border-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#111111] text-[#FFD83B]'
                          : 'bg-[#FAF7EE] text-[#111111] hover:bg-[#111111]/10'
                      }`}
                    >
                      {feat.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 p-4 bg-[#FAF7EE] border-2 border-[#111111]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-xs font-bold uppercase">
                    Active Window: {activeFeature.title}
                  </span>
                  <button
                    type="button"
                    onClick={cycleNextWindow}
                    className="focus-dark inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4 cursor-pointer"
                  >
                    Next window <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="mt-2 text-sm text-[#111111]/85">{activeFeature.summary}</p>
              </div>
            </div>

            {/* Overlapping Tactile Windows */}
            <div className="lg:col-span-7" data-reveal>
              <div className="relative min-h-[340px] sm:min-h-[380px] bg-[#111111]/10 border-2 border-[#111111] p-4 sm:p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-[11px] font-bold text-[#111111]/70">
                    Click any window tab to bring it forward
                  </span>
                  <Layers className="w-4 h-4 text-[#111111]/70" aria-hidden="true" />
                </div>

                {/* Desktop overlapping stack */}
                <div className="relative h-[270px] sm:h-[300px]">
                  {data.pdfPlatform.features.map((feat, baseIdx) => {
                    const stackPos = windowOrder.indexOf(feat.id);
                    const isFront = stackPos === windowOrder.length - 1;
                    const offsetX = isFront ? 0 : (baseIdx - 2) * 14;
                    const offsetY = isFront ? 0 : (stackPos - 2) * 10;
                    const isApplied = appliedFeatures[feat.id];

                    return (
                      <div
                        key={feat.id}
                        onClick={() => bringToFront(feat.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            bringToFront(feat.id);
                          }
                        }}
                        aria-label={`${feat.title} window${isFront ? ' (in front)' : ', click to bring forward'}`}
                        style={{
                          zIndex: stackPos + 10,
                          transform: `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${isFront ? 1 : 0.94})`,
                        }}
                        className={`focus-dark absolute inset-x-0 sm:inset-x-6 top-2 bg-[#FAF7EE] border-2 border-[#111111] transition-all duration-300 cursor-pointer ${
                          isFront
                            ? 'shadow-[8px_8px_0px_#111111]'
                            : 'opacity-85 hover:opacity-100 shadow-[4px_4px_0px_#111111]'
                        }`}
                      >
                        {/* Window Titlebar */}
                        <div
                          className={`flex items-center justify-between px-3.5 py-2 border-b-2 border-[#111111] ${
                            isFront ? 'bg-[#111111] text-[#FFD83B]' : 'bg-[#E5DEC9] text-[#111111]'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-mono-tech text-xs font-bold">
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{feat.title}.doc</span>
                          </div>
                          <span className="font-mono-tech text-[10px] opacity-80">
                            {isFront ? 'FOCUSED' : 'BRING FRONT'}
                          </span>
                        </div>

                        {/* Stylized Document Body */}
                        <div className="p-4 sm:p-5 space-y-2.5">
                          {feat.mockLines.map((line, lineIdx) => (
                            <div
                              key={line}
                              className={`font-mono-tech text-xs sm:text-[13px] px-3 py-2 border border-[#111111]/20 ${
                                lineIdx === 0
                                  ? 'bg-[#FFD83B]/35 font-bold'
                                  : 'bg-white'
                              }`}
                            >
                              {line}
                            </div>
                          ))}

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAppliedFeatures((prev) => ({
                                  ...prev,
                                  [feat.id]: !prev[feat.id],
                                }));
                              }}
                              className="focus-dark px-3.5 py-1.5 bg-[#111111] text-[#F4F1EA] text-xs font-bold hover:bg-[#0052FF] transition-colors cursor-pointer"
                            >
                              {isApplied ? 'Reset preview' : feat.actionLabel}
                            </button>
                            <span className="text-[11px] font-mono-tech text-[#111111]/70">
                              {isApplied ? feat.resultNote : 'Preview ready'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT 02 — HOMESPOT (Property Card Flip) */}
        <div className="mt-20 pt-12 border-t-2 border-[#111111]">
          <div className="max-w-3xl" data-reveal>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111111]/70">
              Tap or click to flip · Role-Based Views
            </p>
            <h3 className="font-display text-4xl sm:text-5xl font-black mt-2 leading-none">
              {data.homeSpot.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#111111]/90">
              {data.homeSpot.narrative}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6" data-reveal>
            {data.homeSpot.cards.map((card, idx) => {
              const isFlipped = !!flippedCards[card.id];
              return (
                <div key={card.id} className="perspective-1000 h-[360px]">
                  <button
                    type="button"
                    onClick={() => toggleCardFlip(card.id)}
                    aria-pressed={isFlipped}
                    aria-label={`${card.frontHeadline} card. Press to flip and inspect ${card.roleView} experience.`}
                    className={`focus-dark relative w-full h-full text-left transform-style-3d transition-transform duration-500 cursor-pointer ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front face */}
                    <div className="backface-hidden absolute inset-0 bg-[#FAF7EE] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between font-mono-tech text-xs font-bold text-[#111111]/70">
                          <span>{card.label}</span>
                          <span className="inline-flex items-center gap-1 text-[#111111]">
                            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" /> Flip
                          </span>
                        </div>

                        {/* Minimal architectural SVG illustration */}
                        <div
                          className={`mt-4 h-36 border-2 border-[#111111] flex items-end justify-center p-3 overflow-hidden ${
                            idx === 0
                              ? 'bg-[#0052FF]'
                              : idx === 1
                              ? 'bg-[#111111]'
                              : 'bg-[#FF551A]'
                          }`}
                          aria-hidden="true"
                        >
                          <svg
                            viewBox="0 0 220 110"
                            className="w-full h-full"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            {idx === 0 && (
                              <>
                                <rect x="28" y="38" width="90" height="72" fill="#F4F1EA" stroke="#111111" strokeWidth="4" />
                                <polygon points="18,40 73,10 128,40" fill="#FFD83B" stroke="#111111" strokeWidth="4" />
                                <rect x="60" y="68" width="26" height="42" fill="#111111" />
                                <rect x="132" y="54" width="60" height="56" fill="#C8FF00" stroke="#111111" strokeWidth="4" />
                                <rect x="148" y="68" width="12" height="14" fill="#111111" />
                                <rect x="168" y="68" width="12" height="14" fill="#111111" />
                              </>
                            )}
                            {idx === 1 && (
                              <>
                                <rect x="22" y="30" width="120" height="80" fill="#FFD83B" stroke="#F4F1EA" strokeWidth="3" />
                                <rect x="142" y="50" width="56" height="60" fill="#C8FF00" stroke="#F4F1EA" strokeWidth="3" />
                                <rect x="42" y="50" width="24" height="24" fill="#111111" />
                                <rect x="82" y="50" width="24" height="24" fill="#111111" />
                                <circle cx="170" cy="28" r="14" fill="#FF551A" />
                              </>
                            )}
                            {idx === 2 && (
                              <>
                                <rect x="35" y="20" width="150" height="90" fill="#F4F1EA" stroke="#111111" strokeWidth="4" />
                                <rect x="35" y="20" width="150" height="22" fill="#111111" />
                                <rect x="52" y="56" width="52" height="12" fill="#FFD83B" />
                                <rect x="52" y="76" width="116" height="10" fill="#111111" opacity="0.2" />
                                <circle cx="152" cy="62" r="10" fill="#0052FF" />
                              </>
                            )}
                          </svg>
                        </div>

                        <h4 className="font-display text-3xl font-black mt-4 leading-none text-[#111111]">
                          {card.frontHeadline}
                        </h4>
                        <p className="mt-2 text-sm text-[#111111]/85 leading-snug">
                          {card.frontSub}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#111111]/20 text-[11px] font-mono-tech text-[#111111]/65">
                        {card.propertyTitle} · {card.mockupTag}
                      </div>
                    </div>

                    {/* Back face */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 bg-[#111111] text-[#F4F1EA] border-2 border-[#111111] shadow-[6px_6px_0px_#FAF7EE] p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between font-mono-tech text-xs text-[#FFD83B]">
                          <span>{card.roleView.toUpperCase()} PERSPECTIVE</span>
                          <span>Tap to return</span>
                        </div>
                        <h4 className="font-display text-3xl font-black mt-4 text-[#C8FF00]">
                          {card.backTitle}
                        </h4>
                        <ul className="mt-5 space-y-3">
                          {card.backPoints.map((pt) => (
                            <li key={pt} className="text-sm leading-relaxed text-[#F4F1EA]/90 flex gap-2.5">
                              <span className="font-mono-tech text-[#FFD83B] font-bold">—</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="font-mono-tech text-[11px] text-[#F4F1EA]/60 border-t border-[#F4F1EA]/15 pt-3">
                        {card.areaLabel}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing line handing off to Chapter 03 */}
        <div className="mt-16 pt-8 border-t-2 border-[#111111] flex flex-col md:flex-row md:items-center justify-between gap-4" data-reveal>
          <p className="text-lg font-bold max-w-2xl">{data.closing}</p>
          <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#111111]/75 whitespace-nowrap">
            Next thread starts April ↓
          </span>
        </div>
      </div>
    </section>
  );
}
