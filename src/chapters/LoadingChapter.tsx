import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Calendar, Check, Code2, Send, Sparkles } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function LoadingChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.loadingChapter;

  // Toggle between messy early desktop vs neatly organised desktop (also auto-progresses on scroll)
  const [organized, setOrganized] = useState(false);
  const [activeTab, setActiveTab] = useState(data.browserTabs[0]);
  const [loadingPct, setLoadingPct] = useState(reducedMotion ? 100 : 28);

  useEffect(() => {
    const el = sectionRef.current;
    const desk = desktopRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);

      if (reducedMotion || !desk) {
        setLoadingPct(100);
        return;
      }

      // Scroll-driven desktop elements coming to life
      gsap.fromTo(
        desk.querySelectorAll('[data-desk-item]'),
        { opacity: 0, y: 36, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: desk,
            start: 'top 78%',
            once: true,
          },
        }
      );

      // Stamp slam for "SENT!" stamps
      gsap.fromTo(
        desk.querySelectorAll('[data-sent-stamp]'),
        { scale: 1.9, opacity: 0, rotate: -18 },
        {
          scale: 1,
          opacity: 1,
          rotate: -8,
          duration: 0.4,
          stagger: 0.18,
          delay: 0.45,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: desk,
            start: 'top 74%',
            once: true,
          },
        }
      );

      // Smoothly drive loading percentage readout as user scrolls through chapter
      const counter = { val: 28 };
      gsap.to(counter, {
        val: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 65%',
          end: 'bottom 75%',
          scrub: true,
          onUpdate: () => setLoadingPct(Math.round(counter.val)),
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const jumpToSkilvorax = () => {
    document.getElementById('skilvorax')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="loading"
      ref={sectionRef}
      className="relative bg-[#151515] text-[#F4F1EA] editorial-grid-dark py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#C8FF00] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#F4F1EA]/20 pb-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#FFD83B]">
              {data.act} · {data.period}
            </p>
            <h2 className="font-display font-black leading-[0.86] tracking-[-0.02em] mt-3 text-[clamp(3.6rem,11vw,9.5rem)] text-[#F4F1EA]">
              <span className="text-[#F4F1EA]/25 mr-3">{data.chapterNumber}</span>
              {data.title}
            </h2>
            <p className="mt-4 text-lg sm:text-xl font-bold text-[#C8FF00] text-balance">
              {data.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-3" data-reveal>
            <div className="w-full max-w-xs border border-[#F4F1EA]/25 bg-[#0D0D0D] p-3">
              <div className="flex items-center justify-between font-mono-tech text-[11px] mb-2">
                <span className="text-[#F4F1EA]/70">YEAR_BOOT_STATUS</span>
                <span className="text-[#C8FF00] font-bold">{loadingPct}%</span>
              </div>
              <div className="h-2 bg-[#252525] overflow-hidden">
                <div
                  className="h-full bg-[#C8FF00] transition-transform duration-150 origin-left"
                  style={{ transform: `scaleX(${loadingPct / 100})` }}
                />
              </div>
            </div>
            <p className="font-mono-tech text-[11px] text-[#F4F1EA]/55">
              Slow loading screen → first opportunity
            </p>
          </div>
        </div>

        {/* Story Narrative */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4 text-base leading-relaxed text-[#F4F1EA]/85" data-reveal>
            {data.story.slice(0, 3).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="lg:col-span-6 space-y-4 text-base leading-relaxed text-[#F4F1EA]/85" data-reveal>
            {data.story.slice(3).map((p, idx) => (
              <p key={p} className={idx === 2 ? 'font-bold text-[#FFD83B] text-lg' : ''}>
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Interactive Desktop / Loading-Screen Experience */}
        <div className="mt-14" ref={desktopRef}>
          {/* Desktop toolbar */}
          <div className="bg-[#0D0D0D] border-2 border-[#F4F1EA]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Browser tabs">
              {data.browserTabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 font-mono-tech text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#C8FF00] text-[#0D0D0D] border-[#C8FF00] font-bold'
                        : 'border-[#F4F1EA]/20 text-[#F4F1EA]/65 hover:text-[#F4F1EA]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOrganized((v) => !v)}
              className={`px-3.5 py-1.5 font-mono-tech text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                organized
                  ? 'bg-[#FFD83B] text-[#0D0D0D] border-[#FFD83B]'
                  : 'border-[#C8FF00] text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#0D0D0D]'
              }`}
            >
              {organized ? 'Tidy view active — Scatter again' : 'Organise desktop'}
            </button>
          </div>

          {/* Desktop canvas */}
          <div className="bg-[#0F0F0F] border-x-2 border-b-2 border-[#F4F1EA]/30 p-5 md:p-8 relative overflow-hidden">
            {/* Scattered handwritten annotations strip */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              {data.annotations.map((note, idx) => (
                <span
                  key={note}
                  data-desk-item
                  style={{
                    transform: organized
                      ? 'rotate(0deg)'
                      : `rotate(${idx % 2 === 0 ? -3 + idx : 2 - idx * 0.5}deg)`,
                  }}
                  className={`inline-block font-mono-tech text-xs px-2.5 py-1 border transition-transform duration-500 ${
                    idx === 1
                      ? 'bg-[#FFD83B] text-[#0D0D0D] border-[#0D0D0D] font-bold'
                      : idx === 4
                      ? 'bg-[#C8FF00] text-[#0D0D0D] border-[#0D0D0D] font-bold'
                      : 'bg-[#1D1D1D] text-[#F4F1EA]/85 border-[#F4F1EA]/25'
                  }`}
                >
                  “{note}”
                </span>
              ))}
            </div>

            {/* Grid of desktop windows */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Code Editor Window */}
              <div
                data-desk-item
                style={{ transform: organized ? 'rotate(0deg)' : 'rotate(-1deg)' }}
                className={`lg:col-span-5 bg-[#111111] border-2 transition-all duration-500 ${
                  activeTab === 'localhost:3000'
                    ? 'border-[#C8FF00] shadow-[6px_6px_0px_#C8FF00]'
                    : 'border-[#F4F1EA]/25'
                }`}
              >
                <div className="px-3.5 py-2 bg-[#1A1A1A] border-b border-[#F4F1EA]/15 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#C8FF00]">
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    early-2026.ts
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#F4F1EA]/50">
                    draft
                  </span>
                </div>
                <pre className="p-4 font-mono-tech text-xs leading-relaxed text-[#F4F1EA]/85 overflow-x-auto">
                  <code>{`const year = { status: "loading..." };

async function figureItOut() {
  buildSomethingSmall();
  sendApplications();
  await practiceForInterviews();
  return "keep showing up";
}`}</code>
                </pre>
                <div className="px-4 pb-3 font-mono-tech text-[11px] text-[#FFD83B]">
                  Note: Back to building.
                </div>
              </div>

              {/* Job Application Cards + Interview Calendar Popups */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {data.applications.map((app, idx) => (
                    <div
                      key={app.id}
                      data-desk-item
                      style={{
                        transform: organized
                          ? 'rotate(0deg)'
                          : `rotate(${idx === 0 ? -1.5 : idx === 1 ? 1.5 : -0.8}deg)`,
                      }}
                      className={`relative bg-[#F4F1EA] text-[#111111] border-2 border-[#111111] p-4 transition-transform duration-500 ${
                        activeTab === 'interview-prep' ? 'ring-2 ring-[#FFD83B]' : ''
                      }`}
                    >
                      <span
                        data-sent-stamp
                        className="inline-block font-display text-xl font-black tracking-wide px-2 py-0.5 bg-[#FF551A] text-[#0D0D0D] border-2 border-[#0D0D0D] mb-2"
                      >
                        {app.stamp}
                      </span>
                      <p className="font-bold text-sm leading-snug">{app.title}</p>
                      <p className="text-xs text-[#111111]/70 mt-1">{app.note}</p>
                      <div className="mt-3 pt-2 border-t border-[#111111]/15 flex items-center gap-1.5 font-mono-tech text-[10px] text-[#111111]/65">
                        <Send className="w-3 h-3" aria-hidden="true" />
                        Early 2026
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interview Calendar Notification Pop-ups */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.notifications.map((notif, idx) => (
                    <div
                      key={notif.id}
                      data-desk-item
                      className="flex items-start gap-3 p-3.5 bg-[#1B1B1B] border-2 border-[#FFD83B]/70"
                    >
                      <div className="w-8 h-8 bg-[#FFD83B] text-[#0D0D0D] flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#FFD83B] font-bold">
                          {notif.label} {idx === 0 ? '· Pop-up' : '· Note'}
                        </p>
                        <p className="text-xs font-bold text-[#F4F1EA] mt-0.5">{notif.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* HealthBridge Early Concept Notes (text-based) */}
              <div
                data-desk-item
                className={`lg:col-span-12 bg-[#0D1A2B] border-2 p-5 md:p-6 transition-colors duration-300 ${
                  activeTab === 'healthbridge-notes.md' || activeTab === 'ideas-draft.md'
                    ? 'border-[#C8FF00]'
                    : 'border-[#F4F1EA]/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-[#F4F1EA]/15">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#C8FF00]">
                      {data.healthBridgeNotes.eyebrow}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-black text-[#F4F1EA] mt-0.5 leading-none">
                      {data.healthBridgeNotes.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-xs text-[#FFD83B]">
                    {data.healthBridgeNotes.caption}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {data.healthBridgeNotes.blocks.map((block, idx) => (
                    <div
                      key={block.code}
                      className={`p-4 border bg-[#091321] ${
                        idx === 0
                          ? 'border-[#C8FF00]/60'
                          : idx === 1
                          ? 'border-[#FFD83B]/50'
                          : 'border-[#FF551A]/50'
                      }`}
                    >
                      <p
                        className={`font-mono-tech text-[11px] font-bold uppercase tracking-wider mb-2 ${
                          idx === 0
                            ? 'text-[#C8FF00]'
                            : idx === 1
                            ? 'text-[#FFD83B]'
                            : 'text-[#FF551A]'
                        }`}
                      >
                        {block.code} · {block.heading}
                      </p>
                      {'body' in block && block.body ? (
                        <p className="text-sm leading-relaxed text-[#F4F1EA]/85">{block.body}</p>
                      ) : (
                        <ul className="space-y-2 text-sm text-[#F4F1EA]/85">
                          {block.items?.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                className="font-mono-tech text-[#F4F1EA]/45 shrink-0"
                                aria-hidden="true"
                              >
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-[#F4F1EA]/12 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
                  <span className="text-[#F4F1EA]/55">{data.healthBridgeNotes.disclaimer}</span>
                  <span className="text-[#C8FF00]">
                    Full screenshots live in Chapter 06 →
                  </span>
                </div>

                {activeTab === 'ideas-draft.md' && (
                  <p className="mt-3 font-mono-tech text-xs text-[#FFD83B]">
                    Open scratchpad tab: messy notes, small experiments, and early healthcare platform ideas.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Closing Unlock Notification */}
        <div className="mt-14" data-reveal>
          <button
            type="button"
            onClick={jumpToSkilvorax}
            className="w-full text-left bg-[#FFD83B] text-[#111111] border-2 border-[#111111] shadow-[8px_8px_0px_#C8FF00] px-6 py-5 md:px-8 md:py-6 flex flex-wrap items-center justify-between gap-4 hover:bg-[#C8FF00] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="w-11 h-11 bg-[#111111] text-[#FFD83B] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#111111]/75 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  March arrived
                </p>
                <p className="font-display text-3xl sm:text-5xl font-black leading-none mt-1">
                  {data.unlockedNotification}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2 bg-[#111111] text-[#F4F1EA] group-hover:translate-y-0.5 transition-transform">
              Enter Chapter 02 <ArrowDown className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
