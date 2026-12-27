import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateChapterReveals, gsap } from '../animations/gsapHelpers';
import { ArchivalPlate } from '../components/ArchivalPlate';
import { PRCourtroom } from '../components/PRCourtroom';
import { ARCHIVE_DATA } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function GitInsightChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const data = ARCHIVE_DATA.gitinsight;

  const [selectedAnalyzerId, setSelectedAnalyzerId] = useState(data.analyzers[0].id);
  const [flowView, setFlowView] = useState<'after' | 'before'>('after');

  const activeAnalyzer =
    data.analyzers.find((a) => a.id === selectedAnalyzerId) || data.analyzers[0];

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
      id="gitinsight"
      ref={sectionRef}
      className="relative bg-[#C8FF00] text-[#0D0D0D] py-20 md:py-28 px-5 md:px-10 lg:px-16 border-t-4 border-[#0D0D0D] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Dramatic Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#0D0D0D] pb-10">
          <div className="lg:col-span-9" data-reveal>
            <p className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#0D0D0D]/75">
              {data.act} · {data.period}
            </p>
            <h2 className="font-display font-black leading-[0.84] tracking-[-0.025em] mt-3 text-[clamp(4.2rem,13vw,11.5rem)]">
              <span className="text-[#0D0D0D]/25 mr-3">{data.chapterNumber}</span>
              {data.title}
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right" data-reveal>
            <p className="text-lg font-bold leading-snug">{data.theme}</p>
            <p className="font-mono-tech text-xs mt-2 text-[#0D0D0D]/70">
              {data.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Opening story + real screenshot plate */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5" data-reveal>
            <p className="font-display text-3xl sm:text-4xl font-bold leading-[1.06] text-balance">
              {data.opening}
            </p>
            {data.continuation.map((line) => (
              <p key={line} className="text-base leading-relaxed text-[#0D0D0D]/90">
                {line}
              </p>
            ))}
            <p className="font-mono-tech text-xs text-[#0D0D0D]/75 border-t border-[#0D0D0D]/25 pt-4">
              GitHub OAuth authentication → repository selection → AI-powered contextual analysis.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-5" data-reveal>
            <ArchivalPlate
              src={data.screenshots.landing}
              alt="GitInsight AI landing page screenshot"
              plateLabel="Plate 01 · GitInsight AI"
              caption="Actual screenshot of the GitInsight AI web interface."
              borderClass="border-[#0D0D0D] border-2"
              bgClass="bg-[#0D0D0D]"
              textClass="text-[#F4F1EA]/80"
            />
          </div>
        </div>

        {/* Real Product Decision: Before / After */}
        <div className="mt-20 p-6 md:p-10 bg-[#0D0D0D] text-[#F4F1EA]" data-reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD83B]">
                Product Decision from Testing
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-black leading-[0.95] mt-2 text-balance">
                {data.productDecision.headline}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#F4F1EA]/80 leading-relaxed">
                {data.productDecision.body}
              </p>

              <div className="mt-6 inline-flex border border-[#F4F1EA]/25 p-1 bg-[#171717]" role="group" aria-label="Toggle before and after user flow">
                <button
                  type="button"
                  onClick={() => setFlowView('before')}
                  className={`px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    flowView === 'before' ? 'bg-[#FF551A] text-[#0D0D0D]' : 'text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setFlowView('after')}
                  className={`px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    flowView === 'after' ? 'bg-[#C8FF00] text-[#0D0D0D]' : 'text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
                  }`}
                >
                  After
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {(flowView === 'before' ? data.productDecision.before : data.productDecision.after).map(
                  (step, idx, arr) => (
                    <div key={step} className="flex items-center gap-3">
                      <span
                        className={`px-3.5 py-2 font-mono-tech text-xs font-bold border ${
                          flowView === 'before'
                            ? 'border-[#FF551A]/60 text-[#FF551A] bg-[#24120C]'
                            : 'border-[#C8FF00] text-[#C8FF00] bg-[#161D09]'
                        }`}
                      >
                        {step}
                      </span>
                      {idx < arr.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-[#F4F1EA]/40 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArchivalPlate
                src={data.screenshots.dashboard}
                alt="GitInsight AI GitHub repository dashboard screenshot"
                plateLabel="Plate 02 · GitHub Repository Dashboard"
                caption="Replaced manual URL pasting with an authenticated dashboard where users pick repositories directly."
                borderClass="border-[#F4F1EA]/25"
                bgClass="bg-[#141414]"
                textClass="text-[#F4F1EA]/75"
              />
            </div>
          </div>
        </div>

        {/* Six Analysis Categories Interactive Selector */}
        <div className="mt-20 pt-12 border-t-2 border-[#0D0D0D]">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#0D0D0D]/70">
                Contextual Analysis · Illustrative Descriptions
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-black mt-1 leading-none">
                Six Analyzers Under the Hood
              </h3>
            </div>
            <p className="text-sm text-[#0D0D0D]/80 max-w-sm">
              Select a category to see what it examines — using illustrative examples, not live repository scores.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6" data-reveal>
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5" role="tablist" aria-label="GitInsight six analyzers">
              {data.analyzers.map((analyzer, idx) => {
                const isSelected = analyzer.id === activeAnalyzer.id;
                return (
                  <button
                    key={analyzer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedAnalyzerId(analyzer.id)}
                    className={`focus-dark p-4 text-left border-2 border-[#0D0D0D] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0D0D0D] text-[#C8FF00] shadow-[5px_5px_0px_#F4F1EA]'
                        : 'bg-[#F4F1EA] text-[#0D0D0D] hover:bg-[#FFD83B]'
                    }`}
                  >
                    <span className="font-mono-tech text-[11px] opacity-65 block">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-2xl sm:text-3xl font-black block mt-1 leading-none">
                      {analyzer.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[6px_6px_0px_#0D0D0D] p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#0D0D0D]/20">
                  <span className="font-mono-tech text-xs font-bold uppercase">
                    Analyzer Focus
                  </span>
                  <span
                    className="w-4 h-4 border border-[#0D0D0D]"
                    style={{ backgroundColor: activeAnalyzer.accentColor }}
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-display text-5xl font-black mt-4 leading-none text-[#0D0D0D]">
                  {activeAnalyzer.name}
                </h4>
                <p className="mt-3 text-base text-[#0D0D0D]/90 leading-relaxed">
                  {activeAnalyzer.shortDesc}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {activeAnalyzer.examines.map((item) => (
                    <li key={item} className="text-sm font-medium flex gap-2.5 text-[#0D0D0D]">
                      <span className="font-mono-tech font-bold">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 pt-4 border-t border-[#0D0D0D]/20 font-mono-tech text-xs text-[#0D0D0D]/75">
                {activeAnalyzer.illustrativeExample}
              </p>
            </div>
          </div>
        </div>

        {/* Newest Feature: Pull Request Analyser + PR Courtroom */}
        <div className="mt-24 pt-14 border-t-4 border-[#0D0D0D]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-6" data-reveal>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/75">
                The Newest Feature
              </p>
              <h3 className="font-display text-5xl sm:text-7xl font-black leading-[0.88] mt-2">
                Did the pull request actually make things better?
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#0D0D0D]/90">
                The newest feature changed the question GitInsight asks. Instead of asking only
                whether a repository has problems, I wanted to understand what changed between two
                versions of the same codebase.
              </p>

              {/* Compact 14-step workflow strip */}
              <details className="mt-6 border-2 border-[#0D0D0D] bg-[#F4F1EA]">
                <summary className="px-4 py-3 font-mono-tech text-xs font-bold uppercase cursor-pointer hover:bg-[#FFD83B] transition-colors">
                  View full 14-step PR analysis workflow
                </summary>
                <ol className="px-5 py-4 border-t border-[#0D0D0D]/20 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono-tech text-[#0D0D0D]/85">
                  {data.prWorkflow.map((step, i) => (
                    <li key={step} className="flex gap-2">
                      <span className="font-bold opacity-60">{String(i + 1).padStart(2, '0')}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </details>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <ArchivalPlate
                src={data.screenshots.compare}
                alt="GitInsight AI Compare Analyses Over Time modal screenshot"
                plateLabel="Plate 03 · Compare Analyses Over Time"
                caption="Screenshot of GitInsight AI comparing commit-pinned analyses, attribution, and category deltas."
                borderClass="border-[#0D0D0D] border-2"
                bgClass="bg-[#0D0D0D]"
                textClass="text-[#F4F1EA]/80"
              />
            </div>
          </div>

          <div data-reveal>
            <PRCourtroom />
          </div>
        </div>
      </div>
    </section>
  );
}
