import { useEffect, useRef, useState } from 'react';
import { Disc3, ExternalLink } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { WrappedWidgets } from '../components/WrappedWidgets';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function OffTheClockChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.offTheClock;
  const [captainNoteOpen, setCaptainNoteOpen] = useState(false);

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
      id="off-the-clock"
      ref={sectionRef}
      className="relative bg-[#F4F1EA] text-[#111111] py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#111111] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#111111] pb-10">
          <div className="lg:col-span-8" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#C8102E]">
              {data.chapterNumber} · Beyond the Code
            </p>
            <h2 className="font-display font-black leading-[0.86] tracking-[-0.02em] mt-3 text-[clamp(4rem,12vw,10rem)]">
              {data.title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right" data-reveal>
            <p className="text-base font-medium text-[#111111]/85">{data.subtitle}</p>
          </div>
        </div>

        {/* Football Scoreboard Block */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#C8102E] text-[#F4F1EA] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] p-6 md:p-10 flex flex-col justify-between" data-reveal>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD83B]">
                  Football · {data.football.team} Fan
                </p>
                <span className="font-mono-tech text-xs font-bold px-2.5 py-0.5 bg-[#FFD83B] text-[#111111]">
                  {data.football.seasonTag}
                </span>
              </div>

              <h3 className="font-display text-5xl sm:text-7xl font-black leading-[0.88] text-[#F4F1EA] mt-3">
                {data.football.headline}
              </h3>

              <figure className="mt-5 border-2 border-[#111111] bg-[#111111] overflow-hidden">
                <img
                  src={data.football.celebrationImage}
                  alt={data.football.celebrationAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-72 object-cover object-top block"
                />
                <figcaption className="px-3.5 py-2.5 font-mono-tech text-xs text-[#F4F1EA]/90 border-t border-[#F4F1EA]/15">
                  {data.football.note}
                </figcaption>
              </figure>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {data.football.players.map((p) => {
                const isCaptain = p.name.includes('Ødegaard');
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => isCaptain && setCaptainNoteOpen((v) => !v)}
                    className={`p-3.5 text-left border border-[#F4F1EA]/35 bg-[#9E0B22] transition-colors ${
                      isCaptain ? 'cursor-pointer hover:bg-[#111111]' : 'cursor-default'
                    }`}
                  >
                    <p className="font-bold text-sm text-[#F4F1EA]">{p.name}</p>
                    <p className="font-mono-tech text-xs text-[#FFD83B] mt-1">“{p.title}”</p>
                    {isCaptain && captainNoteOpen && (
                      <p className="mt-2 text-[11px] text-[#C8FF00] font-mono-tech">
                        {p.easterEgg}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Anime Watchlist */}
          <div className="lg:col-span-5 bg-[#111111] text-[#F4F1EA] border-2 border-[#111111] shadow-[8px_8px_0px_#C8102E] p-6 md:p-8 flex flex-col justify-between" data-reveal>
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF00]">
                Anime Watchlist
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-black mt-1 leading-none">
                Personal Ratings
              </h3>
              <ul className="mt-6 divide-y divide-[#F4F1EA]/15">
                {data.anime.map((item) => (
                  <li key={item.title} className="py-4 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-bold text-base text-[#F4F1EA]">{item.title}</p>
                      <p className="text-xs text-[#F4F1EA]/65 mt-0.5">{item.note}</p>
                    </div>
                    <span className="font-display text-3xl font-black text-[#FFD83B] tabular-nums shrink-0">
                      {item.rating}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Music rotation */}
            <div className="mt-8 pt-6 border-t border-[#F4F1EA]/20">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF00] mb-3 inline-flex items-center gap-2">
                <Disc3 className="w-4 h-4" aria-hidden="true" />
                On Heavy Rotation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.music.map((artist, idx) => (
                  <div
                    key={artist.name}
                    className={`p-3.5 border ${
                      idx === 0
                        ? 'bg-[#FFD83B] text-[#111111] border-[#FFD83B]'
                        : 'bg-[#1D1D1D] text-[#F4F1EA] border-[#F4F1EA]/20'
                    }`}
                  >
                    <p className="font-display text-2xl font-black leading-none">{artist.name}</p>
                    <p className="text-xs mt-1.5 opacity-80">{artist.note}</p>
                  </div>
                ))}
              </div>
              {ARCHIVE_DATA.wrappedLinks.spotifyUrl && (
                <a
                  href={ARCHIVE_DATA.wrappedLinks.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#1CFF6A] text-[#0D0D0D] text-xs font-bold uppercase tracking-wider hover:bg-[#C8FF00] transition-colors"
                >
                  Open Spotify Wrapped <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Spotify & GitHub Wrapped Cards */}
        <div data-reveal>
          <WrappedWidgets />
        </div>
      </div>
    </section>
  );
}
