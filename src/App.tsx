import { useEffect, useState } from 'react';
import { ScrollTrigger } from './animations/gsapHelpers';
import { BirthdayChapter } from './chapters/BirthdayChapter';
import { BossFightChapter } from './chapters/BossFightChapter';
import { DsaChapter } from './chapters/DsaChapter';
import { ExpansionChapter } from './chapters/ExpansionChapter';
import { FinaleChapter } from './chapters/FinaleChapter';
import { GitInsightChapter } from './chapters/GitInsightChapter';
import { LoadingChapter } from './chapters/LoadingChapter';
import { Opening } from './chapters/Opening';
import { SkilvoraXChapter } from './chapters/SkilvoraXChapter';
import { WorkshopChapter } from './chapters/WorkshopChapter';
import { OffTheClockChapter } from './chapters/OffTheClockChapter';
import { ConsoleEasterEgg } from './components/ConsoleEasterEgg';
import { ShareModal } from './components/ShareModal';
import { TopProgressBar } from './components/TopProgressBar';
import { ARCHIVE_DATA } from './data/archive';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const progress = useScrollProgress();
  const [activeChapterId, setActiveChapterId] = useState('opening');
  const [shareOpen, setShareOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // Playful real DevTools console welcome message (easter egg)
  useEffect(() => {
    console.log(
      '%cTHE 2026 ARCHIVE — FIYIN',
      'background:#C8FF00;color:#0D0D0D;font-weight:900;padding:6px 10px;font-size:14px;'
    );
    console.log('2026 was for experimenting. 2027 is for depth. (Tip: press the terminal icon in the top bar for a hidden note.)');
  }, []);

  // Track active section in view
  useEffect(() => {
    const ids = ['opening', ...ARCHIVE_DATA.chapters.map((c) => c.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [replayKey]);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F4F1EA]">
      <TopProgressBar
        progress={progress}
        activeChapterId={activeChapterId}
        onShare={() => setShareOpen(true)}
        onOpenConsole={() => setConsoleOpen(true)}
      />

      <main key={replayKey}>
        <Opening />
        <LoadingChapter />
        <SkilvoraXChapter />
        <GitInsightChapter />
        <BirthdayChapter />
        <DsaChapter />
        <ExpansionChapter />
        <BossFightChapter />
        <WorkshopChapter />
        <OffTheClockChapter />
        <FinaleChapter
          onReplay={handleReplay}
          onShare={() => setShareOpen(true)}
        />
      </main>

      <footer className="bg-[#090909] text-[#F4F1EA]/60 border-t border-[#F4F1EA]/12 px-5 md:px-10 lg:px-16 py-8">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs">
          <span>
            {ARCHIVE_DATA.person.fullName} ({ARCHIVE_DATA.person.name}) · {ARCHIVE_DATA.person.location}
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setConsoleOpen(true)}
              className="hover:text-[#C8FF00] transition-colors cursor-pointer"
            >
              Console note
            </button>
            <button
              type="button"
              onClick={handleReplay}
              className="hover:text-[#C8FF00] transition-colors cursor-pointer"
            >
              Back to top
            </button>
          </div>
        </div>
      </footer>

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
      <ConsoleEasterEgg open={consoleOpen} onClose={() => setConsoleOpen(false)} />
    </div>
  );
}
