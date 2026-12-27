import { Share2, Terminal } from 'lucide-react';
import { ARCHIVE_DATA } from '../data/archive';

interface TopProgressBarProps {
  progress: number;
  activeChapterId: string;
  onShare: () => void;
  onOpenConsole: () => void;
}

export function TopProgressBar({
  progress,
  activeChapterId,
  onShare,
  onOpenConsole,
}: TopProgressBarProps) {
  const pct = Math.round(progress * 100);
  const formattedPct = String(pct).padStart(2, '0');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Approximate month marker from scroll progress (0..1 -> Jan..Dec)
  const monthProgress = Math.min(100, Math.max(0, progress * 100));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D] border-b border-[#F4F1EA]/15">
      {/* Main single-row bar: 3-zone contract */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-12 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand + actual scroll unlock readout */}
        <a
          href="#opening"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 font-mono-tech text-xs md:text-sm font-bold tracking-wider text-[#F4F1EA] whitespace-nowrap shrink-0 hover:text-[#C8FF00] transition-colors"
        >
          <img
            src={ARCHIVE_DATA.brandAssets.logo}
            alt={ARCHIVE_DATA.brandAssets.logoAlt}
            referrerPolicy="no-referrer"
            className="w-7 h-7 object-cover border border-[#C8FF00] bg-[#0D0D0D] shrink-0"
          />
          <span>
            2026 UNLOCKED: <span className="text-[#C8FF00]">{formattedPct}%</span>
          </span>
        </a>

        {/* Zone 2: Clean concise chapter links (desktop) */}
        <nav
          aria-label="Archive chapters"
          className="hidden lg:flex items-center gap-4 text-xs font-medium text-[#F4F1EA]/70"
        >
          {ARCHIVE_DATA.chapters.slice(0, 6).map((ch) => {
            const isActive = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollTo(ch.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#C8FF00] underline underline-offset-4 decoration-2'
                    : 'hover:text-[#F4F1EA]'
                }`}
              >
                {ch.code}. {ch.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => scrollTo('finale')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activeChapterId === 'finale'
                ? 'text-[#C8FF00] underline underline-offset-4 decoration-2'
                : 'hover:text-[#F4F1EA]'
            }`}
          >
            2027
          </button>
        </nav>

        {/* Zone 3: Primary action (+ tiny console easter egg trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenConsole}
            aria-label="Open archive note console"
            title="Console note"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 text-[#F4F1EA]/55 hover:text-[#C8FF00] transition-colors cursor-pointer"
          >
            <Terminal className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C8FF00] text-[#0D0D0D] text-xs font-bold whitespace-nowrap shrink-0 hover:bg-[#FFD83B] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </div>

      {/* Actual scroll fill bar */}
      <div className="h-[3px] w-full bg-[#242424]" aria-hidden="true">
        <div
          className="h-full bg-[#C8FF00] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Persistent overlapping year timeline band (desktop & tablet; compact on mobile) */}
      <div
        className="hidden sm:block bg-[#121212] border-t border-[#F4F1EA]/10 px-4 md:px-8 py-1.5"
        aria-label="Overlapping 2026 project timeline: SkilvoraX March to October, GitInsight AI April to December and ongoing"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-[120px_1fr] items-center gap-4">
          <div className="font-mono-tech text-[10px] text-[#F4F1EA]/60 uppercase tracking-wider whitespace-nowrap">
            Active threads
          </div>
          <div className="relative h-5 flex flex-col justify-center gap-[3px]">
            {/* Month ticks */}
            <div className="absolute inset-0 grid grid-cols-12 pointer-events-none">
              {ARCHIVE_DATA.timelineMonths.map((m) => (
                <div key={m} className="border-l border-[#F4F1EA]/10 flex items-center pl-1">
                  <span className="font-mono-tech text-[9px] text-[#F4F1EA]/30 hidden md:inline">
                    {m}
                  </span>
                </div>
              ))}
            </div>
            {/* SkilvoraX: MAR (2/12 = 16.67%) to OCT (10/12 = 83.33%) */}
            <button
              type="button"
              onClick={() => scrollTo('skilvorax')}
              title="SkilvoraX: March – October 2026"
              className="relative h-[5px] bg-[#FFD83B] cursor-pointer hover:brightness-110 transition-all z-10 text-left"
              style={{ marginLeft: '16.67%', width: '66.66%' }}
            >
              <span className="sr-only">Jump to SkilvoraX (March to October)</span>
            </button>
            {/* GitInsight AI: APR (3/12 = 25%) to DEC+ (100%) */}
            <button
              type="button"
              onClick={() => scrollTo('gitinsight')}
              title="GitInsight AI: April – December 2026 (Ongoing)"
              className="relative h-[5px] bg-[#C8FF00] cursor-pointer hover:brightness-110 transition-all z-10 text-left"
              style={{ marginLeft: '25%', width: '75%' }}
            >
              <span className="sr-only">Jump to GitInsight AI (April to ongoing)</span>
            </button>
            {/* Current scroll playhead */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#F4F1EA] z-20 pointer-events-none"
              style={{ left: `${monthProgress}%` }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
