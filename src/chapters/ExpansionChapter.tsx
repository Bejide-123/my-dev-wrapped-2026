import { useEffect, useRef, useState } from 'react';
import { Folder, Music, RotateCcw, Users } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { ArchivalPlate } from '../components/ArchivalPlate';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ExpansionChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.expansion;

  // 4A: No Lies! Party Room state
  const [votedPlayerId, setVotedPlayerId] = useState<string | null>(null);

  // 4B: HealthBridge role switcher
  const [hbRoleId, setHbRoleId] = useState<'patient' | 'receptionist' | 'doctor'>('patient');
  const activeRole =
    data.healthBridge.roles.find((r) => r.id === hbRoleId) || data.healthBridge.roles[0];

  // 4C: Music Side Quest crate
  const [activeFolderId, setActiveFolderId] = useState<string>('kick');
  const activeFolder =
    data.musicSideQuest.folders.find((f) => f.id === activeFolderId) ||
    data.musicSideQuest.folders[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      animateChapterReveals(el, reducedMotion);
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  const totalDemoVotes =
    data.noLies.players.reduce((sum, p) => sum + p.demoVotes, 0) + (votedPlayerId ? 1 : 0);

  return (
    <section id="expansion" ref={sectionRef} className="relative overflow-x-clip border-t-4 border-[#0D0D0D]">
      {/* CHAPTER 06 INTRO + 6A: NO LIES! (Electric Cobalt Blue) */}
      <div className="bg-[#0052FF] text-[#F4F1EA] py-20 md:py-28 px-5 md:px-10 lg:px-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#F4F1EA]/30 pb-10">
            <div className="lg:col-span-8" data-reveal>
              <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#FFD83B]">
                {data.act} · {data.period}
              </p>
              <h2 className="font-display font-black leading-[0.85] tracking-[-0.02em] mt-3 text-[clamp(4rem,13vw,11rem)]">
                <span className="text-[#F4F1EA]/25 mr-3">{data.chapterNumber}</span>
                {data.title}
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right" data-reveal>
              <p className="text-lg font-bold text-[#F4F1EA]">{data.theme}</p>
            </div>
          </div>

          <p className="mt-10 text-lg md:text-2xl leading-relaxed max-w-3xl text-[#F4F1EA]/95" data-reveal>
            {data.opening}
          </p>

          {/* 4A — No Lies! Party Room */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5" data-reveal>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#C8FF00]">
                6A · Multiplayer Party Game
              </p>
              <h3 className="font-display text-6xl sm:text-7xl font-black leading-[0.88] text-[#FFD83B]">
                {data.noLies.title}
              </h3>
              <p className="text-base leading-relaxed text-[#F4F1EA]/90">
                {data.noLies.narrative}
              </p>
              <ul className="space-y-2 border-t border-[#F4F1EA]/20 pt-4 text-sm text-[#F4F1EA]/90">
                {data.noLies.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="font-mono-tech text-[#C8FF00] font-bold">→</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono-tech text-xs text-[#F4F1EA]/70">
                Stack: {data.noLies.stack.join(' · ')}
              </p>
            </div>

            {/* Playable Party Room */}
            <div className="lg:col-span-7" data-reveal>
              <div className="bg-[#0D0D0D] text-[#F4F1EA] border-2 border-[#F4F1EA] shadow-[8px_8px_0px_#FFD83B] p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F4F1EA]/15">
                  <span className="inline-flex items-center gap-2 font-display text-2xl font-black text-[#FFD83B]">
                    <Users className="w-5 h-5" aria-hidden="true" />
                    THE PARTY ROOM
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#C8FF00]">
                    DEMO DATA · NOT CONNECTED TO LIVE GAME
                  </span>
                </div>

                {/* Fictional players joining strip */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech text-[11px] text-[#F4F1EA]/60 mr-1">
                    Room members (fictional):
                  </span>
                  {data.noLies.players.map((p) => (
                    <span
                      key={p.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold text-[#0D0D0D]"
                      style={{ backgroundColor: p.color }}
                    >
                      <span>{p.initials}</span>
                      <span className="font-normal">{p.name}</span>
                    </span>
                  ))}
                </div>

                {/* Sample Prompt */}
                <div className="mt-6 p-5 bg-[#171717] border border-[#F4F1EA]/20">
                  <p className="font-mono-tech text-[11px] text-[#F4F1EA]/55 uppercase">
                    Anonymous Voting Prompt (Sample)
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold leading-tight mt-2 text-[#F4F1EA]">
                    “{data.noLies.question}”
                  </p>
                </div>

                {/* Voting buttons / results */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.noLies.players.map((player) => {
                    const isPicked = votedPlayerId === player.id;
                    const count = player.demoVotes + (isPicked ? 1 : 0);
                    const pct = Math.round((count / totalDemoVotes) * 100);

                    return (
                      <button
                        key={player.id}
                        type="button"
                        onClick={() => setVotedPlayerId(player.id)}
                        className={`p-4 text-left border-2 transition-all cursor-pointer ${
                          isPicked
                            ? 'border-[#C8FF00] bg-[#161E0A]'
                            : 'border-[#F4F1EA]/20 bg-[#141414] hover:border-[#FFD83B]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-base text-[#F4F1EA]">{player.name}</span>
                          <span className="font-mono-tech text-xs font-bold text-[#FFD83B]">
                            {votedPlayerId ? `${count} demo votes (${pct}%)` : 'Vote'}
                          </span>
                        </div>
                        {votedPlayerId && (
                          <>
                            <div className="mt-2 h-2 bg-[#2A2A2A] overflow-hidden">
                              <div
                                className="h-full transition-all duration-300"
                                style={{ width: `${pct}%`, backgroundColor: player.color }}
                              />
                            </div>
                            <p className="mt-2 text-xs text-[#F4F1EA]/70 italic">{player.alibi}</p>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F4F1EA]/15">
                  <p className="text-xs text-[#F4F1EA]/75 font-mono-tech">
                    {votedPlayerId
                      ? 'Sample reveal complete — player names & votes are fictional demo data.'
                      : 'Pick any fictional player above to reveal the playful sample votes.'}
                  </p>
                  {votedPlayerId && (
                    <button
                      type="button"
                      onClick={() => setVotedPlayerId(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8FF00] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Vote again
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4B — HEALTHBRIDGE (Off-white editorial clinical canvas) */}
      <div className="bg-[#F4F1EA] text-[#0D1117] py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#0D0D0D]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5" data-reveal>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#0052FF]">
                6B · Full-Stack Healthcare Platform
              </p>
              <h3 className="font-display text-6xl sm:text-7xl font-black leading-[0.88] text-[#0D1117]">
                {data.healthBridge.title}
              </h3>
              <p className="text-base leading-relaxed text-[#0D1117]/85">
                {data.healthBridge.narrative}
              </p>

              <div className="border-t border-[#0D1117]/20 pt-5 space-y-3 text-sm">
                <div>
                  <span className="font-mono-tech text-xs font-bold uppercase text-[#0D1117]/60 block">
                    Architecture
                  </span>
                  <p className="mt-1">
                    Frontend: {data.healthBridge.frontend.join(', ')} · Backend:{' '}
                    {data.healthBridge.backend.join(', ')}
                  </p>
                </div>
                <div>
                  <span className="font-mono-tech text-xs font-bold uppercase text-[#0D1117]/60 block">
                    Domain Models & APIs
                  </span>
                  <p className="mt-1">{data.healthBridge.models.join(' · ')}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-xs font-bold uppercase text-[#0D1117]/60 block">
                    Auth & Security
                  </span>
                  <p className="mt-1">{data.healthBridge.authItems.join(' · ')}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-xs font-bold uppercase text-[#0D1117]/60 block">
                    Appointment & Real-time Flows
                  </span>
                  <p className="mt-1">
                    {[...data.healthBridge.appointmentItems, ...data.healthBridge.realtimeItems].join(
                      ' · '
                    )}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#FFD83B] border-2 border-[#0D1117] text-sm font-bold">
                Milestone: {data.healthBridge.milestone}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6" data-reveal>
              <ArchivalPlate
                src={data.healthBridge.landingScreenshot}
                alt="HealthBridge landing page screenshot"
                plateLabel="Plate 04 · HealthBridge Landing Interface"
                caption="Actual screenshot of the HealthBridge frontend interface."
                borderClass="border-[#0D1117] border-2"
                bgClass="bg-white"
                textClass="text-[#0D1117]/75"
              />

              {/* Signature Interaction: Switch Roles */}
              <div className="bg-white border-2 border-[#0D1117] shadow-[8px_8px_0px_#0D1117] overflow-hidden">
                <div className="p-4 bg-[#0D1117] text-[#F4F1EA] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#C8FF00]">
                      Simulated Role Switcher · Illustrative Mock Data
                    </p>
                    <p className="font-bold text-sm mt-0.5">
                      Same backend, three different experiences
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="HealthBridge user roles">
                    {data.healthBridge.roles.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        role="tab"
                        aria-selected={hbRoleId === r.id}
                        onClick={() => setHbRoleId(r.id)}
                        className={`px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          hbRoleId === r.id
                            ? 'bg-[#C8FF00] text-[#0D0D0D]'
                            : 'bg-[#1F2937] text-[#F4F1EA]/80 hover:text-white'
                        }`}
                      >
                        {r.roleLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-5 md:p-6 space-y-5">
                  <div>
                    <h4 className="font-display text-3xl sm:text-4xl font-black text-[#0D1117] leading-none">
                      {activeRole.heading}
                    </h4>
                    <p className="mt-2 text-sm text-[#0D1117]/80">{activeRole.subtitle}</p>
                    <p className="mt-2 font-mono-tech text-xs text-[#0052FF] font-bold">
                      Flow: {activeRole.primaryWorkflow}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeRole.highlights.map((item) => (
                      <div key={item.label} className="p-3.5 bg-[#F4F1EA] border border-[#0D1117]/20">
                        <span className="font-mono-tech text-[10px] font-bold uppercase text-[#0B7A4B] block">
                          {item.status}
                        </span>
                        <p className="font-bold text-sm mt-1 text-[#0D1117]">{item.label}</p>
                        <p className="text-xs text-[#0D1117]/75 mt-1">{item.detail}</p>
                      </div>
                    ))}
                  </div>

                  {activeRole.screenshot && (
                    <ArchivalPlate
                      src={activeRole.screenshot}
                      alt={activeRole.screenshotCaption || activeRole.heading}
                      plateLabel={`Screenshot · ${activeRole.roleLabel} Dashboard`}
                      caption={activeRole.screenshotCaption || ''}
                      borderClass="border-[#0D1117]/25"
                      bgClass="bg-[#F4F1EA]"
                      textClass="text-[#0D1117]/70"
                    />
                  )}

                  <p className="font-mono-tech text-xs text-[#0D1117]/65 border-t border-[#0D1117]/15 pt-3">
                    {activeRole.realtimeNote} Not a live healthcare system.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4C — THE MUSIC SIDE QUEST (Warm Yellow playful crate) */}
      <div className="bg-[#FFD83B] text-[#111111] py-20 md:py-24 px-5 md:px-10 lg:px-16 border-t-4 border-[#111111]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4" data-reveal>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#111111]/75 inline-flex items-center gap-2">
              <Music className="w-3.5 h-3.5" aria-hidden="true" />
              6C · The Music Side Quest
            </p>
            <h3 className="font-display text-5xl sm:text-7xl font-black leading-[0.86]">
              {data.musicSideQuest.headline}
            </h3>
            <p className="text-base leading-relaxed text-[#111111]/90">
              {data.musicSideQuest.intro}
            </p>
            <p className="text-base font-bold text-[#111111]">
              {data.musicSideQuest.punchline}
            </p>
            <p className="font-mono-tech text-xs text-[#111111]/70">
              Tools: Waveform Free · Vital · Afrobeats & Amapiano experiments (no completed songs claimed)
            </p>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <div className="bg-[#111111] text-[#F4F1EA] p-6 border-2 border-[#111111] shadow-[8px_8px_0px_#F4F1EA]">
              <p className="font-mono-tech text-xs text-[#FFD83B] mb-4">
                SAMPLE_PACK_INGREDIENTS/ — Click a folder
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {data.musicSideQuest.folders.map((folder) => {
                  const isActive = folder.id === activeFolder.id;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => setActiveFolderId(folder.id)}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        isActive
                          ? folder.isSecret
                            ? 'bg-[#FF551A] text-[#0D0D0D] border-[#FF551A]'
                            : 'bg-[#FFD83B] text-[#0D0D0D] border-[#FFD83B]'
                          : folder.isSecret
                          ? 'border-dashed border-[#F4F1EA]/30 text-[#F4F1EA]/65 hover:border-[#FF551A]'
                          : 'border-[#F4F1EA]/25 text-[#F4F1EA] hover:border-[#FFD83B]'
                      }`}
                    >
                      <Folder className="w-4 h-4 mb-2" aria-hidden="true" />
                      <div className="font-bold text-sm truncate">{folder.label}</div>
                      <div className="font-mono-tech text-[11px] opacity-75">{folder.folderCount}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 p-4 bg-[#1C1C1C] border border-[#F4F1EA]/20">
                <p className="font-mono-tech text-xs text-[#C8FF00]">
                  {activeFolder.label} · {activeFolder.note}
                </p>
                <p className="mt-1.5 text-base font-bold text-[#F4F1EA]">
                  “{activeFolder.reaction}”
                </p>
                <p className="mt-2 font-mono-tech text-[11px] text-[#F4F1EA]/55">
                  {data.musicSideQuest.verdictLine}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4D — THE BIG SHIFT (Reflective Dark Charcoal Ladder) */}
      <div className="bg-[#0D0D0D] text-[#F4F1EA] py-24 md:py-32 px-5 md:px-10 lg:px-16 border-t-4 border-[#111111]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5" data-reveal>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#C8FF00]">
              6D · The Big Shift
            </p>
            <p className="text-lg sm:text-xl leading-relaxed text-[#F4F1EA]/90">
              {data.bigShift.intro}
            </p>
            <ul className="space-y-2.5 py-4 border-y border-[#F4F1EA]/15 font-mono-tech text-sm text-[#FFD83B]">
              {data.bigShift.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p className="text-base text-[#F4F1EA]/80">{data.bigShift.closing}</p>
          </div>

          <div className="lg:col-span-7 space-y-4" data-reveal>
            {data.bigShift.steps.map((step, i) => (
              <div key={step} className="space-y-4">
                <div
                  className={`font-display font-black uppercase leading-[0.9] tracking-tight ${
                    i === 3
                      ? 'text-4xl sm:text-6xl md:text-7xl text-[#C8FF00]'
                      : i === 2
                      ? 'text-4xl sm:text-6xl text-[#FFD83B]'
                      : 'text-3xl sm:text-5xl text-[#F4F1EA]/75'
                  }`}
                >
                  {step}
                </div>
                {i < data.bigShift.steps.length - 1 && (
                  <span className="font-mono-tech text-xl text-[#F4F1EA]/35 block" aria-hidden="true">
                    ↓
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
