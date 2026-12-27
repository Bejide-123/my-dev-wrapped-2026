import { useEffect, useRef, useState } from 'react';
import { Check, Play, RotateCcw, Scale, ShieldAlert } from 'lucide-react';
import { ARCHIVE_DATA, type CourtroomIssue } from '../data/archive';
import { useReducedMotion } from '../hooks/useReducedMotion';

const OUTCOME_STYLES: Record<CourtroomIssue['outcome'], { bg: string; text: string }> = {
  RESOLVED: { bg: '#1CFF6A', text: '#0D0D0D' },
  INTRODUCED: { bg: '#FF551A', text: '#0D0D0D' },
  IMPROVED: { bg: '#C8FF00', text: '#0D0D0D' },
  WORSENED: { bg: '#D9261C', text: '#F4F1EA' },
  'STILL HERE': { bg: '#FFD83B', text: '#0D0D0D' },
};

const VERDICT_COLORS: Record<'APPROVED' | 'NEEDS WORK' | 'BLOCKED', { bg: string; text: string }> = {
  APPROVED: { bg: '#1CFF6A', text: '#0D0D0D' },
  'NEEDS WORK': { bg: '#FFD83B', text: '#0D0D0D' },
  BLOCKED: { bg: '#D9261C', text: '#F4F1EA' },
};

export function PRCourtroom() {
  const scenarios = ARCHIVE_DATA.gitinsight.courtroomScenarios;
  const analyzerNames = ARCHIVE_DATA.gitinsight.analyzers.map((a) => a.name);
  const reducedMotion = useReducedMotion();

  const [scenarioId, setScenarioId] = useState<'approved' | 'needs-work' | 'blocked'>('needs-work');
  const [stage, setStage] = useState<number>(0); // 0 = idle, 1..6 = stages
  const [running, setRunning] = useState(false);
  const [visibleAnalyzers, setVisibleAnalyzers] = useState<number>(0);
  const timersRef = useRef<number[]>([]);

  const scenario = scenarios.find((s) => s.id === scenarioId) || scenarios[0];

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const resetDemo = () => {
    clearTimers();
    setRunning(false);
    setStage(0);
    setVisibleAnalyzers(0);
  };

  const runReview = () => {
    clearTimers();
    if (reducedMotion) {
      setRunning(false);
      setVisibleAnalyzers(analyzerNames.length);
      setStage(6);
      return;
    }

    setRunning(true);
    setStage(1);
    setVisibleAnalyzers(0);

    // Stage 2: 6 analyzers march in
    schedule(() => {
      setStage(2);
      analyzerNames.forEach((_, idx) => {
        schedule(() => setVisibleAnalyzers(idx + 1), idx * 170);
      });
    }, 550);

    // Stage 3: issue cards flip
    schedule(() => setStage(3), 1850);

    // Stage 4: score comparison
    schedule(() => setStage(4), 2650);

    // Stage 5: verdict stamp slams
    schedule(() => setStage(5), 3350);

    // Stage 6: suggested fixes
    schedule(() => {
      setStage(6);
      setRunning(false);
    }, 4050);
  };

  const selectScenario = (id: 'approved' | 'needs-work' | 'blocked') => {
    setScenarioId(id);
    resetDemo();
  };

  const delta = scenario.scoreHead - scenario.scoreBase;

  return (
    <div className="bg-[#0D0D0D] text-[#F4F1EA] border-2 border-[#0D0D0D] shadow-[10px_10px_0px_#0D0D0D] overflow-hidden">
      {/* Courtroom header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#141414] border-b border-[#F4F1EA]/15">
        <div className="flex items-center gap-2.5">
          <Scale className="w-4 h-4 text-[#C8FF00]" aria-hidden="true" />
          <span className="font-display text-2xl font-black tracking-wide text-[#F4F1EA]">
            THE PR COURTROOM
          </span>
        </div>
        <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#FFD83B]">
          INTERACTIVE DEMO — FICTIONAL SAMPLE DATA
        </span>
      </div>

      {/* Controls row */}
      <div className="px-5 py-4 border-b border-[#F4F1EA]/15 flex flex-wrap items-center justify-between gap-4 bg-[#101010]">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sample PR scenario">
          {scenarios.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => selectScenario(sc.id)}
              className={`px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                scenarioId === sc.id
                  ? 'bg-[#F4F1EA] text-[#0D0D0D] border-[#F4F1EA]'
                  : 'border-[#F4F1EA]/25 text-[#F4F1EA]/75 hover:border-[#C8FF00] hover:text-[#C8FF00]'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runReview}
            disabled={running}
            className="inline-flex items-center gap-2 px-5 py-2 bg-[#C8FF00] text-[#0D0D0D] text-xs font-black uppercase tracking-wider hover:bg-[#FFD83B] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {running ? 'Reviewing...' : stage >= 6 ? 'Run Again' : 'Run Review'}
          </button>
          {stage > 0 && (
            <button
              type="button"
              onClick={resetDemo}
              aria-label="Reset courtroom demo"
              className="p-2 border border-[#F4F1EA]/25 text-[#F4F1EA]/75 hover:text-[#C8FF00] hover:border-[#C8FF00] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Courtroom stage area */}
      <div className="p-5 md:p-7 space-y-6">
        {/* Stage 1: PR Docket */}
        <div
          className={`p-4 border transition-all duration-300 ${
            stage >= 1 ? 'border-[#C8FF00] bg-[#161A10]' : 'border-[#F4F1EA]/15 bg-[#141414]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[#F4F1EA]/60">
            <span>STAGE 01 · PULL REQUEST DOCKET (FICTIONAL)</span>
            <span>
              {scenario.baseCommit} → {scenario.headCommit}
            </span>
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA] mt-1">
            {scenario.prTitle}
          </p>
          <p className="font-mono-tech text-xs text-[#C8FF00] mt-1">{scenario.branch}</p>
        </div>

        {/* Idle prompt */}
        {stage === 0 && (
          <div className="py-10 text-center border border-dashed border-[#F4F1EA]/25">
            <p className="text-sm text-[#F4F1EA]/75 max-w-md mx-auto">
              Press <strong className="text-[#C8FF00]">Run Review</strong> to watch the six analyzers
              examine this fictional pull request, classify issue deltas, compare sample scores,
              and slam down a verdict.
            </p>
          </div>
        )}

        {/* Stage 2: 6 Analyzers Panel */}
        {stage >= 2 && (
          <div>
            <p className="font-mono-tech text-[11px] text-[#F4F1EA]/60 mb-2.5">
              STAGE 02 · SIX ANALYZERS ENTERING THE COURTROOM
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {analyzerNames.map((name, idx) => {
                const shown = idx < visibleAnalyzers;
                return (
                  <div
                    key={name}
                    className={`px-3 py-2.5 border font-mono-tech text-xs font-bold text-center transition-all duration-300 ${
                      shown
                        ? 'opacity-100 translate-y-0 border-[#C8FF00] bg-[#1A210D] text-[#C8FF00]'
                        : 'opacity-20 translate-y-2 border-[#F4F1EA]/15 text-[#F4F1EA]/50'
                    }`}
                  >
                    {shown ? <Check className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> : null}
                    {name}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Stage 3: Issue Evidence Cards */}
        {stage >= 3 && (
          <div>
            <p className="font-mono-tech text-[11px] text-[#F4F1EA]/60 mb-2.5">
              STAGE 03 · DIFF EVIDENCE CLASSIFIED
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scenario.issues.map((issue) => {
                const badge = OUTCOME_STYLES[issue.outcome];
                return (
                  <div
                    key={issue.id}
                    className="p-4 border border-[#F4F1EA]/20 bg-[#151515] flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] text-[#F4F1EA]/60">
                          {issue.analyzer}
                        </span>
                        <span
                          className="font-mono-tech text-[11px] font-black px-2 py-0.5"
                          style={{ backgroundColor: badge.bg, color: badge.text }}
                        >
                          {issue.outcome}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-[#F4F1EA] mt-2">{issue.title}</h4>
                      <p className="text-xs text-[#F4F1EA]/75 mt-1 leading-relaxed">
                        {issue.detail}
                      </p>
                    </div>
                    <p className="font-mono-tech text-[11px] text-[#C8FF00]/85 border-t border-[#F4F1EA]/10 pt-2">
                      Note: {issue.fixHint}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Stage 4 & 5: Sample Score Comparison + Verdict Stamp */}
        {stage >= 4 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
            <div className="md:col-span-7 p-5 border border-[#F4F1EA]/25 bg-[#141414] flex flex-col justify-between">
              <p className="font-mono-tech text-[11px] text-[#FFD83B]">
                STAGE 04 · ILLUSTRATIVE SCORE COMPARISON (FICTIONAL DATA)
              </p>
              <div className="mt-4 flex flex-wrap items-end gap-4 sm:gap-8">
                <div>
                  <span className="font-mono-tech text-xs text-[#F4F1EA]/55 block">BASE</span>
                  <span className="font-display text-6xl font-black leading-none text-[#F4F1EA]/65">
                    {scenario.scoreBase}
                  </span>
                </div>
                <span className="font-display text-4xl text-[#F4F1EA]/35 pb-1">→</span>
                <div>
                  <span className="font-mono-tech text-xs text-[#F4F1EA]/55 block">HEAD</span>
                  <span className="font-display text-6xl font-black leading-none text-[#F4F1EA]">
                    {scenario.scoreHead}
                  </span>
                </div>
                <div className="pb-1">
                  <span
                    className={`font-mono-tech text-sm font-bold ${
                      delta >= 0 ? 'text-[#1CFF6A]' : 'text-[#FF551A]'
                    }`}
                  >
                    {delta >= 0 ? `+${delta}` : delta} sample pts
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[11px] font-mono-tech text-[#F4F1EA]/50">
                Sample numbers used solely to illustrate how commit diffs change scores.
              </p>
            </div>

            <div className="md:col-span-5 p-5 border border-[#F4F1EA]/25 bg-[#141414] flex flex-col items-center justify-center min-h-[150px] overflow-hidden">
              <p className="font-mono-tech text-[11px] text-[#F4F1EA]/60 mb-3">
                STAGE 05 · COURTROOM VERDICT
              </p>
              {stage >= 5 ? (
                <div
                  className={`${
                    reducedMotion ? '' : 'animate-stamp'
                  } border-4 border-[#0D0D0D] px-6 py-2.5 font-display text-4xl sm:text-5xl font-black tracking-wider uppercase`}
                  style={{
                    backgroundColor: VERDICT_COLORS[scenario.verdict].bg,
                    color: VERDICT_COLORS[scenario.verdict].text,
                  }}
                >
                  {scenario.verdict}
                </div>
              ) : (
                <span className="font-mono-tech text-xs text-[#F4F1EA]/45">Deliberating...</span>
              )}
            </div>
          </div>
        )}

        {/* Stage 6: Suggested Fixes */}
        {stage >= 6 && (
          <div className="p-5 border border-[#C8FF00]/45 bg-[#141A0E]">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#C8FF00]">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              STAGE 06 · SUGGESTED FIXES (DEMO OUTPUT)
            </div>
            <ul className="mt-3 space-y-2">
              {scenario.suggestedFixes.map((fix) => (
                <li key={fix} className="text-sm text-[#F4F1EA]/90 flex gap-2.5">
                  <span className="font-mono-tech text-[#C8FF00]">→</span>
                  <span>{fix}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
