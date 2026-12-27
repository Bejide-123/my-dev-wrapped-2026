import { useEffect, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { ARCHIVE_DATA } from '../data/archive';
import { WrappedWidgets } from './WrappedWidgets';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

type ShareTab = 'archive' | 'spotify' | 'github';

export function ShareModal({ open, onClose }: ShareModalProps) {
  const [tab, setTab] = useState<ShareTab>('archive');
  const [status, setStatus] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { shareCard } = ARCHIVE_DATA.finale;
  const spotifyData = ARCHIVE_DATA.wrappedCards.spotify;
  const githubData = ARCHIVE_DATA.wrappedCards.github;
  const shareUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setStatus('Archive link copied to clipboard.');
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatus('Could not copy automatically. Copy the URL from your browser bar.');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'The 2026 Archive — Fiyin',
          text: '2026 was for experimenting. 2027 is for depth.',
          url: shareUrl,
        });
        setStatus('Shared successfully.');
        return;
      } catch {
        // Fallback silently if user cancels or browser blocks
      }
    }
    await handleCopyLink();
  };

  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    const width = 1080;
    const height = 1350;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setStatus('Canvas export is unavailable in this browser.');
      return;
    }

    const accent = tab === 'spotify' ? '#1CFF6A' : '#C8FF00';

    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = accent;
    ctx.fillRect(56, 56, width - 112, 18);
    ctx.fillRect(56, height - 74, width - 112, 18);

    if (tab === 'archive') {
      ctx.fillStyle = accent;
      ctx.font = '700 32px monospace';
      ctx.fillText(shareCard.title, 80, 150);

      ctx.fillStyle = '#F4F1EA';
      ctx.font = '900 132px "Big Shoulders Display", Impact, sans-serif';
      ctx.fillText(shareCard.author, 80, 290);

      ctx.fillStyle = '#FFD83B';
      ctx.font = '500 28px monospace';
      ctx.fillText('LAGOS, NIGERIA  ·  DEVELOPER YEAR-IN-REVIEW', 80, 348);

      ctx.fillStyle = 'rgba(244,241,234,0.22)';
      ctx.fillRect(80, 396, width - 160, 2);

      let y = 490;
      shareCard.points.forEach((pt, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#C8FF00' : '#FFD83B';
        ctx.font = '700 28px monospace';
        ctx.fillText(`0${idx + 1}`, 80, y);

        ctx.fillStyle = '#F4F1EA';
        ctx.font = '500 38px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(pt, 150, y);
        y += 96;
      });

      ctx.fillStyle = '#C8FF00';
      ctx.fillRect(80, 1085, width - 160, 132);
      ctx.fillStyle = '#0D0D0D';
      ctx.font = '800 50px "Big Shoulders Display", Impact, sans-serif';
      ctx.fillText(shareCard.footer, 114, 1168);
    } else if (tab === 'spotify') {
      ctx.fillStyle = '#1CFF6A';
      ctx.font = '700 32px monospace';
      ctx.fillText('SPOTIFY WRAPPED  ·  2026', 80, 150);

      ctx.fillStyle = '#F4F1EA';
      ctx.font = '900 92px "Big Shoulders Display", Impact, sans-serif';
      ctx.fillText('TWENTY ONE PILOTS', 80, 270);
      ctx.fillText('× TEMS', 80, 360);

      ctx.fillStyle = '#1CFF6A';
      ctx.font = '700 42px monospace';
      ctx.fillText(`MINUTES: ${spotifyData.defaultMinutes}`, 80, 460);

      ctx.fillStyle = '#FFD83B';
      ctx.font = '500 28px monospace';
      ctx.fillText(`VIBE: ${spotifyData.defaultGenre}`, 80, 515);

      let y = 620;
      spotifyData.defaultTracks.forEach((tr, idx) => {
        ctx.fillStyle = '#1CFF6A';
        ctx.font = '700 28px monospace';
        ctx.fillText(`0${idx + 1}`, 80, y);
        ctx.fillStyle = '#F4F1EA';
        ctx.font = '600 36px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(tr.title, 150, y);
        y += 82;
      });

      ctx.fillStyle = '#1CFF6A';
      ctx.fillRect(80, 1085, width - 160, 132);
      ctx.fillStyle = '#0D0D0D';
      ctx.font = '800 46px "Big Shoulders Display", Impact, sans-serif';
      ctx.fillText('FIYIN  ·  THE 2026 ARCHIVE', 114, 1168);
    } else {
      ctx.fillStyle = '#C8FF00';
      ctx.font = '700 32px monospace';
      ctx.fillText('GITHUB WRAPPED  ·  @BEJIDE-123  ·  TOP 20%', 80, 150);

      ctx.fillStyle = '#F4F1EA';
      ctx.font = '900 100px "Big Shoulders Display", Impact, sans-serif';
      ctx.fillText(`COMMITS: ${githubData.defaultCommits}`, 80, 290);

      ctx.fillStyle = '#FFD83B';
      ctx.font = '700 36px monospace';
      ctx.fillText(`STREAK: ${githubData.defaultStreak}  ·  STARS: ${githubData.stars}`, 80, 365);
      ctx.fillText(`BEST: ${githubData.bestMonth} / ${githubData.bestDay}  ·  ${githubData.powerLevel}`, 80, 420);
      ctx.fillStyle = '#C8FF00';
      ctx.font = '500 28px monospace';
      ctx.fillText('TS 55%  ·  JS 39%  ·  Python 4%  ·  CSS 2%', 80, 472);

      ctx.fillStyle = 'rgba(244,241,234,0.22)';
      ctx.fillRect(80, 512, width - 160, 2);

      let y = 590;
      ARCHIVE_DATA.wrappedCards.github.highlightedRepos.forEach((repo) => {
        ctx.fillStyle = '#F4F1EA';
        ctx.font = '500 34px monospace';
        ctx.fillText(`• ${repo}`, 80, y);
        y += 72;
      });

      ctx.fillStyle = '#C8FF00';
      ctx.fillRect(80, 1085, width - 160, 132);
      ctx.fillStyle = '#0D0D0D';
      ctx.font = '800 46px "Big Shoulders Display", Impact, sans-serif';
      ctx.fillText('2026: EXPERIMENTING → 2027: DEPTH', 114, 1168);
    }

    const link = document.createElement('a');
    link.download = `the-2026-archive-${tab}-fiyin.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setStatus(`${tab.toUpperCase()} summary card downloaded.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-[100] bg-[#0D0D0D]/90 p-4 flex items-center justify-center overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#141414] border-2 border-[#C8FF00] text-[#F4F1EA] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4F1EA]/15">
          <h2
            id="share-modal-title"
            className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF00]"
          >
            Share & Wrapped Cards
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="p-1 text-[#F4F1EA]/70 hover:text-[#C8FF00] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Tab Switcher */}
        <div className="px-5 pt-4 flex gap-1.5" role="tablist" aria-label="Share card type">
          {(
            [
              { id: 'archive', label: 'Archive Card' },
              { id: 'spotify', label: 'Spotify Wrapped' },
              { id: 'github', label: 'GitHub Wrapped' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => {
                setTab(item.id);
                setStatus('');
              }}
              className={`px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id
                  ? item.id === 'spotify'
                    ? 'bg-[#1CFF6A] text-[#0D0D0D]'
                    : 'bg-[#C8FF00] text-[#0D0D0D]'
                  : 'bg-[#202020] text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Active Card Body */}
        <div className="p-5">
          {tab === 'archive' && (
            <div className="bg-[#0D0D0D] border-t-8 border-b-8 border-[#C8FF00] p-6">
              <p className="font-mono-tech text-xs tracking-widest text-[#C8FF00]">
                {shareCard.title}
              </p>
              <h3 className="font-display text-6xl font-black tracking-tight text-[#F4F1EA] mt-1 leading-none">
                {shareCard.author}
              </h3>
              <p className="font-mono-tech text-[11px] text-[#FFD83B] mt-2">
                {ARCHIVE_DATA.person.location} · Developer Year-in-Review
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#F4F1EA]/15 pt-5">
                {shareCard.points.map((point, idx) => (
                  <li key={point} className="flex items-baseline gap-3 text-sm text-[#F4F1EA]">
                    <span
                      className={`font-mono-tech text-xs font-bold ${
                        idx % 2 === 0 ? 'text-[#C8FF00]' : 'text-[#FFD83B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 bg-[#C8FF00] text-[#0D0D0D] px-4 py-3 font-display text-2xl sm:text-3xl font-black tracking-tight">
                {shareCard.footer}
              </div>
            </div>
          )}

          {tab === 'spotify' && <WrappedWidgets mode="spotify-only" />}

          {tab === 'github' && <WrappedWidgets mode="github-only" />}

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C8FF00] text-[#0D0D0D] text-xs font-bold hover:bg-[#FFD83B] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F4F1EA] text-[#0D0D0D] text-xs font-bold hover:bg-[#FFD83B] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Link'}
            </button>
            <button
              type="button"
              onClick={handleDownloadCard}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F4F1EA]/35 text-[#F4F1EA] text-xs font-bold hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Save PNG
            </button>
          </div>

          {status && (
            <p className="mt-3 font-mono-tech text-xs text-[#C8FF00]" role="status">
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
