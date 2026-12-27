import { useState } from 'react';
import { Disc3, ExternalLink, GitBranch } from 'lucide-react';
import { ARCHIVE_DATA } from '../data/archive';

interface WrappedWidgetsProps {
  mode?: 'section' | 'spotify-only' | 'github-only';
}

export function WrappedWidgets({ mode = 'section' }: WrappedWidgetsProps) {
  const spotifyData = ARCHIVE_DATA.wrappedCards.spotify;
  const githubData = ARCHIVE_DATA.wrappedCards.github;
  const { spotifyUrl, githubUrl } = ARCHIVE_DATA.wrappedLinks;

  const [selectedMonth, setSelectedMonth] = useState(11); // DEC default
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);

  const activeMilestone =
    githubData.monthMilestones[selectedMonth] || githubData.monthMilestones[0];

  const renderSpotifyCard = () => (
    <div className="bg-[#0D0D0D] text-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[8px_8px_0px_#1CFF6A] flex flex-col justify-between overflow-hidden">
      {/* Top Banner */}
      <div className="bg-[#1CFF6A] text-[#0D0D0D] px-5 py-3.5 flex items-center justify-between gap-2 border-b-2 border-[#0D0D0D]">
        <div className="flex items-center gap-2 font-mono-tech text-xs font-black uppercase tracking-wider">
          <Disc3 className="w-4 h-4" aria-hidden="true" />
          Spotify Wrapped · 2026
        </div>
        <span className="font-mono-tech text-[10px] font-bold uppercase opacity-75">
          Year in Audio
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-tech text-[11px] text-[#1CFF6A] uppercase">
              Verified Rotation
            </p>
            <span className="font-mono-tech text-[11px] text-[#F4F1EA]/60">
              {spotifyData.defaultGenre}
            </span>
          </div>
          <h4 className="font-display text-4xl sm:text-5xl font-black leading-[0.9] mt-1.5 text-[#F4F1EA]">
            {spotifyData.topArtists.join(' × ')}
          </h4>

          {/* Minutes Readout */}
          <div className="mt-5 p-4 bg-[#171717] border border-[#F4F1EA]/15 flex items-end justify-between gap-3">
            <div>
              <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block uppercase">
                Minutes Listened
              </span>
              <span className="font-display text-4xl sm:text-5xl font-black leading-none text-[#1CFF6A] tabular-nums mt-1 block">
                {spotifyData.defaultMinutes}
              </span>
            </div>
            <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 text-right max-w-[150px]">
              From 2026 Spotify Wrapped
            </span>
          </div>

          <div className="mt-3 px-3 py-2 bg-[#141414] border border-[#F4F1EA]/12 flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase text-[#F4F1EA]/55">
              Wrapped Top 5 Artists
            </span>
            <span className="text-[11px] text-[#F4F1EA]/85">
              {spotifyData.wrappedTopArtists.join(' · ')}
            </span>
          </div>

          {/* Interactive Top Tracks List */}
          <div className="mt-5">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F4F1EA]/55 mb-2">
              Top Tracks · Click to spotlight
            </p>
            <div className="space-y-1.5">
              {spotifyData.defaultTracks.map((track, idx) => {
                const isActive = idx === activeTrackIdx;
                return (
                  <button
                    key={track.title}
                    type="button"
                    onClick={() => setActiveTrackIdx(idx)}
                    className={`w-full px-3 py-2 text-left border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1CFF6A] text-[#0D0D0D] border-[#1CFF6A]'
                        : 'bg-[#141414] text-[#F4F1EA] border-[#F4F1EA]/12 hover:border-[#1CFF6A]/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono-tech text-xs font-bold shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-bold truncate">{track.title}</span>
                    </div>
                    <span
                      className={`font-mono-tech text-[10px] shrink-0 truncate max-w-[130px] ${
                        isActive ? 'text-[#0D0D0D]/80' : 'text-[#F4F1EA]/55'
                      }`}
                    >
                      {track.artist}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F4F1EA]/15 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55">
            147 samples · 0 full beats produced
          </span>
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1CFF6A] text-[#0D0D0D] font-mono-tech text-[11px] font-bold hover:bg-[#FFD83B] transition-colors"
          >
            Open Link <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );

  const renderGithubCard = () => (
    <div className="bg-[#0D0D0D] text-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[8px_8px_0px_#C8FF00] flex flex-col justify-between overflow-hidden">
      {/* Top Banner */}
      <div className="bg-[#C8FF00] text-[#0D0D0D] px-5 py-3.5 flex items-center justify-between gap-2 border-b-2 border-[#0D0D0D]">
        <div className="flex items-center gap-2 font-mono-tech text-xs font-black uppercase tracking-wider">
          <GitBranch className="w-4 h-4" aria-hidden="true" />
          GitHub Wrapped · {githubData.handle}
        </div>
        <span className="font-mono-tech text-[10px] font-bold uppercase opacity-75">
          {githubData.percentile}
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-5">
        <div>
          {/* Stat Grid */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono-tech text-[11px] font-bold text-[#C8FF00]">
              {githubData.percentile} · Power Level: {githubData.powerLevel}
            </span>
            <span className="font-mono-tech text-[11px] text-[#F4F1EA]/70">
              Best Month: {githubData.bestMonth} · Best Day: {githubData.bestDay} ·{' '}
              {githubData.stars} Stars
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 bg-[#171717] border border-[#F4F1EA]/15">
              <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">COMMITS</span>
              <span className="font-display text-3xl sm:text-4xl font-black text-[#C8FF00] leading-none mt-1 block tabular-nums">
                {githubData.defaultCommits}
              </span>
            </div>
            <div className="p-3 bg-[#171717] border border-[#F4F1EA]/15">
              <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">STREAK</span>
              <span className="font-display text-3xl sm:text-4xl font-black text-[#FFD83B] leading-none mt-1 block tabular-nums">
                {githubData.defaultStreak}
              </span>
            </div>
            <div className="p-3 bg-[#171717] border border-[#F4F1EA]/15">
              <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">TOP LANG</span>
              <span className="font-display text-2xl sm:text-3xl font-black text-[#F4F1EA] leading-none mt-1.5 block truncate">
                {githubData.defaultTopLang}
              </span>
            </div>
          </div>

          {/* Flat Language Breakdown Bar */}
          <div className="mt-4">
            <div className="h-3 w-full flex overflow-hidden border border-[#F4F1EA]/20">
              {githubData.languageBreakdown.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                  title={`${lang.name} ${lang.pct}%`}
                />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono-tech text-[10px] text-[#F4F1EA]/80">
              {githubData.languageBreakdown.map((lang) => (
                <span key={lang.name} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 inline-block shrink-0"
                    style={{ backgroundColor: lang.color }}
                    aria-hidden="true"
                  />
                  {lang.name} {lang.pct}%
                </span>
              ))}
            </div>
          </div>

          {/* Interactive 12-Month Milestone Strip */}
          <div className="mt-5">
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#F4F1EA]/55 mb-2">
              <span>2026 MILESTONE TIMELINE</span>
              <span>Tap month</span>
            </div>
            <div className="grid grid-cols-12 gap-1">
              {githubData.monthMilestones.map((m, idx) => {
                const isSelected = idx === selectedMonth;
                const levelBg =
                  m.level === 4
                    ? '#C8FF00'
                    : m.level === 3
                    ? '#FFD83B'
                    : m.level === 2
                    ? '#4C6600'
                    : '#262626';
                return (
                  <button
                    key={m.month}
                    type="button"
                    onClick={() => setSelectedMonth(idx)}
                    onMouseEnter={() => setSelectedMonth(idx)}
                    aria-label={`${m.month}: ${m.note}`}
                    className={`h-8 border transition-transform cursor-pointer ${
                      isSelected ? 'border-[#F4F1EA] -translate-y-0.5' : 'border-[#0D0D0D]'
                    }`}
                    style={{ backgroundColor: levelBg }}
                  />
                );
              })}
            </div>
            <div className="mt-2.5 p-3 bg-[#151515] border border-[#F4F1EA]/12 flex items-baseline justify-between gap-3">
              <span className="font-mono-tech text-xs font-bold text-[#C8FF00] shrink-0">
                {activeMilestone.month}
              </span>
              <span className="text-xs text-[#F4F1EA]/85 text-right">{activeMilestone.note}</span>
            </div>
          </div>

          {/* Highlighted Repos */}
          <div className="mt-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F4F1EA]/55 mb-2">
              Repositories Featured in Archive
            </p>
            <div className="flex flex-wrap gap-1.5">
              {githubData.highlightedRepos.map((repo) => (
                <span
                  key={repo}
                  className="font-mono-tech text-[10px] px-2 py-1 bg-[#171717] border border-[#F4F1EA]/15 text-[#F4F1EA]/85"
                >
                  {repo.replace('Bejide-123/', '')}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F4F1EA]/15 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55">
            {githubData.defaultActiveDays
              ? `${githubData.defaultActiveDays} active days`
              : `Peak month: ${githubData.bestMonth} · Best day: ${githubData.bestDay}`}
          </span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C8FF00] text-[#0D0D0D] font-mono-tech text-[11px] font-bold hover:bg-[#FFD83B] transition-colors"
          >
            Open Link <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );

  if (mode === 'spotify-only') return renderSpotifyCard();
  if (mode === 'github-only') return renderGithubCard();

  return (
    <div className="mt-16 pt-12 border-t-2 border-[#111111]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#111111]/70">
            Interactive Cards · 2026 Stats
          </p>
          <h3 className="font-display text-4xl sm:text-5xl font-black leading-none mt-1 text-[#111111]">
            Spotify & GitHub Wrapped
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#111111]/75 max-w-sm">
          A snapshot from my 2026 Spotify and GitHub Wrapped cards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {renderSpotifyCard()}
        {renderGithubCard()}
      </div>
    </div>
  );
}
