import { useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, RotateCcw } from 'lucide-react';
import { ARCHIVE_DATA } from '../data/archive';

export function SlidingWindowDemo() {
  const arr = ARCHIVE_DATA.dsa.windowArray;
  const target = ARCHIVE_DATA.dsa.windowTarget;

  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(1);
  const [bestLen, setBestLen] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const windowSlice = arr.slice(left, right + 1);
  const currentSum = windowSlice.reduce((acc, n) => acc + n, 0);
  const meetsTarget = currentSum >= target;
  const canShrinkMore = meetsTarget && left < right && currentSum - arr[left] >= target;

  const updateBest = (l: number, r: number) => {
    const sum = arr.slice(l, r + 1).reduce((a, b) => a + b, 0);
    if (sum >= target) {
      const len = r - l + 1;
      setBestLen((prev) => (prev === null ? len : Math.min(prev, len)));
    }
  };

  const expandRight = () => {
    if (right < arr.length - 1) {
      const nextR = right + 1;
      setRight(nextR);
      updateBest(left, nextR);
    }
  };

  const retractRight = () => {
    if (right > left) {
      const nextR = right - 1;
      setRight(nextR);
      updateBest(left, nextR);
    }
  };

  const shrinkLeft = () => {
    if (left < right) {
      const nextL = left + 1;
      setLeft(nextL);
      updateBest(nextL, right);
    }
  };

  const widenLeft = () => {
    if (left > 0) {
      const nextL = left - 1;
      setLeft(nextL);
      updateBest(nextL, right);
    }
  };

  const reset = () => {
    setLeft(0);
    setRight(1);
    setBestLen(null);
    setShowHint(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      expandRight();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      shrinkLeft();
    } else if (e.key === 'r' || e.key === 'R') {
      reset();
    }
  };

  return (
    <div
      className="bg-[#111111] text-[#F4F1EA] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] p-5 md:p-8"
      onKeyDown={onKeyDown}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F4F1EA]/15">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FFD83B]">
            Playable Visualizer · Target Sum ≥ {target} (Illustrative Array)
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-black text-[#F4F1EA] mt-1 leading-none">
            Find the shortest window with sum ≥ {target}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#FFD83B] text-[#FFD83B] text-xs font-bold hover:bg-[#FFD83B] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#F4F1EA]/30 text-[#F4F1EA]/80 text-xs font-bold hover:border-[#F4F1EA] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Live Array Display */}
      <div className="mt-7 overflow-x-auto pb-3">
        <div className="flex items-stretch gap-2 min-w-max mx-auto justify-center">
          {arr.map((val, idx) => {
            const inside = idx >= left && idx <= right;
            const isL = idx === left;
            const isR = idx === right;
            return (
              <button
                key={`${idx}-${val}`}
                type="button"
                onClick={() => {
                  if (idx < left) {
                    setLeft(idx);
                    updateBest(idx, right);
                  } else if (idx > right) {
                    setRight(idx);
                    updateBest(left, idx);
                  } else if (idx === left && left < right) {
                    shrinkLeft();
                  } else if (idx === right && right > left) {
                    retractRight();
                  }
                }}
                aria-label={`Index ${idx}, value ${val}${inside ? ', inside window' : ''}`}
                className={`relative w-14 h-20 sm:w-16 sm:h-24 border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                  inside
                    ? meetsTarget
                      ? 'bg-[#C8FF00] text-[#0D0D0D] border-[#C8FF00] -translate-y-1'
                      : 'bg-[#FF551A] text-[#0D0D0D] border-[#FFD83B] -translate-y-1'
                    : 'bg-[#1B1B1B] text-[#F4F1EA]/45 border-[#F4F1EA]/15 hover:border-[#F4F1EA]/40'
                }`}
              >
                <span className="font-mono-tech text-[10px] opacity-70 absolute top-1.5 left-2">
                  [{idx}]
                </span>
                <span className="font-display text-4xl font-black leading-none">{val}</span>
                {(isL || isR) && (
                  <span className="font-mono-tech text-[10px] font-bold absolute bottom-1">
                    {isL && isR ? 'L/R' : isL ? 'L' : 'R'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Readout strip */}
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 border border-[#F4F1EA]/15 bg-[#171717]">
          <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">CURRENT WINDOW</span>
          <span className="font-mono-tech text-sm font-bold text-[#F4F1EA] mt-1 block">
            [{windowSlice.join(', ')}]
          </span>
        </div>
        <div className="p-3.5 border border-[#F4F1EA]/15 bg-[#171717]">
          <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">CURRENT SUM</span>
          <span
            className={`font-display text-3xl font-black leading-none mt-1 block ${
              meetsTarget ? 'text-[#C8FF00]' : 'text-[#FF551A]'
            }`}
          >
            {currentSum} / {target}
          </span>
        </div>
        <div className="p-3.5 border border-[#F4F1EA]/15 bg-[#171717]">
          <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">WINDOW LENGTH</span>
          <span className="font-display text-3xl font-black leading-none text-[#F4F1EA] mt-1 block">
            {windowSlice.length}
          </span>
        </div>
        <div className="p-3.5 border border-[#F4F1EA]/15 bg-[#171717]">
          <span className="font-mono-tech text-[10px] text-[#F4F1EA]/55 block">BEST VALID LEN</span>
          <span className="font-display text-3xl font-black leading-none text-[#FFD83B] mt-1 block">
            {bestLen === null ? '—' : bestLen}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={widenLeft}
          disabled={left === 0}
          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 bg-[#1D1D1D] border border-[#F4F1EA]/25 text-xs font-bold hover:border-[#FFD83B] disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Left -1
        </button>
        <button
          type="button"
          onClick={shrinkLeft}
          disabled={left >= right}
          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 bg-[#FFD83B] text-[#0D0D0D] text-xs font-bold hover:brightness-105 disabled:opacity-35 cursor-pointer"
        >
          Shrink Left +1 <ChevronRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={retractRight}
          disabled={right <= left}
          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 bg-[#1D1D1D] border border-[#F4F1EA]/25 text-xs font-bold hover:border-[#C8FF00] disabled:opacity-35 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Right -1
        </button>
        <button
          type="button"
          onClick={expandRight}
          disabled={right === arr.length - 1}
          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 bg-[#C8FF00] text-[#0D0D0D] text-xs font-bold hover:brightness-105 disabled:opacity-35 cursor-pointer"
        >
          Expand Right +1 <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Live status feedback */}
      <div className="mt-4 p-4 border border-[#F4F1EA]/15 bg-[#161616] text-xs sm:text-sm leading-relaxed">
        {canShrinkMore ? (
          <p className="text-[#C8FF00]">
            <strong>Notice the while-loop moment:</strong> Removing <code>{arr[left]}</code> on the
            left still leaves a sum of <code>{currentSum - arr[left]}</code> (≥ {target}). A single{' '}
            <code>if</code> would stop too early — a <code>while</code> loop keeps shrinking until
            the window is as tight as possible!
          </p>
        ) : meetsTarget ? (
          <p className="text-[#C8FF00]">
            Valid window reached! Try shrinking from the left to see if you can beat your shortest
            length, or expand right to discover shorter windows further down the array.
          </p>
        ) : (
          <p className="text-[#F4F1EA]/80">
            Sum is below {target}. Expand the right pointer to pull more elements into the window.
            (Tip: you can also use Left/Right arrow keys when focused inside this panel.)
          </p>
        )}
      </div>

      {showHint && (
        <div className="mt-3 p-4 border-2 border-[#FFD83B] bg-[#211B09] text-xs sm:text-sm text-[#F4F1EA] space-y-2">
          <p className="font-mono-tech text-xs font-bold text-[#FFD83B]">
            HINT — NOT THE FULL SOLUTION
          </p>
          <p>
            Expand <code>right</code> until <code>sum &gt;= {target}</code>. Once it qualifies, ask:
            <em> “Can I drop <code>arr[left]</code> and still stay valid?”</em> Use a{' '}
            <code>while</code> loop so you keep shrinking every time that remains true.
          </p>
        </div>
      )}
    </div>
  );
}
