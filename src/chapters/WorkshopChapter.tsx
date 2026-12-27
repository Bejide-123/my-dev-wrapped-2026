import { useEffect, useRef, useState } from 'react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { ARCHIVE_DATA, type WorkshopItem } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STATUS_BADGE: Record<WorkshopItem['status'], { bg: string; text: string }> = {
  BUILT: { bg: '#1CFF6A', text: '#0D0D0D' },
  EXPLORED: { bg: '#C8FF00', text: '#0D0D0D' },
  'IN PROGRESS': { bg: '#FFD83B', text: '#0D0D0D' },
  SCOPED: { bg: '#0052FF', text: '#F4F1EA' },
  CONCEPT: { bg: '#2C2C2C', text: '#F4F1EA' },
};

const GROUPS = ['All', 'Built or explored', 'In progress', 'Scoped or conceptual'] as const;

export function WorkshopChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.workshop;

  const [filter, setFilter] = useState<(typeof GROUPS)[number]>('All');
  const [selectedId, setSelectedId] = useState<string>(data.items[0].id);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  const filtered =
    filter === 'All' ? data.items : data.items.filter((i) => i.group === filter);
  const selectedItem =
    filtered.find((i) => i.id === selectedId) || filtered[0] || data.items[0];

  return (
    <section
      id="workshop"
      ref={sectionRef}
      className="relative bg-[#141414] text-[#F4F1EA] py-16 md:py-24 px-5 md:px-10 lg:px-16 border-t border-[#F4F1EA]/15 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1EA]/15 pb-8" data-reveal>
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#F4F1EA]/55">
              {data.chapterNumber} · Compact Workbench
            </p>
            <h2 className="font-display text-5xl sm:text-7xl font-black leading-none mt-2">
              {data.title}
            </h2>
            <p className="text-sm text-[#F4F1EA]/70 mt-2">{data.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter workshop items">
            {GROUPS.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setFilter(grp)}
                className={`px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === grp
                    ? 'bg-[#C8FF00] text-[#0D0D0D]'
                    : 'bg-[#1F1F1F] text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" data-reveal>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {filtered.map((item) => {
              const isSelected = item.id === selectedItem.id;
              const badge = STATUS_BADGE[item.status];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`p-4 text-left border transition-colors cursor-pointer flex flex-col justify-between min-h-[116px] ${
                    isSelected
                      ? 'bg-[#202020] border-[#C8FF00]'
                      : 'bg-[#191919] border-[#F4F1EA]/12 hover:border-[#F4F1EA]/40'
                  }`}
                >
                  <span
                    className="font-mono-tech text-[10px] font-bold px-2 py-0.5 self-start"
                    style={{ backgroundColor: badge.bg, color: badge.text }}
                  >
                    {item.status}
                  </span>
                  <h3 className="font-bold text-sm text-[#F4F1EA] mt-3 leading-snug">
                    {item.title}
                  </h3>
                </button>
              );
            })}
          </div>

          <aside className="lg:col-span-4 p-6 bg-[#0D0D0D] border border-[#C8FF00]/45">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F4F1EA]/15">
              <span className="font-mono-tech text-[11px] text-[#F4F1EA]/55 uppercase">
                Workbench Note
              </span>
              <span
                className="font-mono-tech text-[10px] font-bold px-2 py-0.5"
                style={{
                  backgroundColor: STATUS_BADGE[selectedItem.status].bg,
                  color: STATUS_BADGE[selectedItem.status].text,
                }}
              >
                {selectedItem.status}
              </span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-black mt-4 leading-none text-[#F4F1EA]">
              {selectedItem.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/80">
              {selectedItem.description}
            </p>
            <p className="mt-4 pt-3 border-t border-[#F4F1EA]/10 font-mono-tech text-xs text-[#FFD83B]">
              {selectedItem.group} · {selectedItem.stackNote}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
