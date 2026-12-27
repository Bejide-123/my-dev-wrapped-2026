import { useRef, useState } from 'react';
import { Move, RotateCcw } from 'lucide-react';

interface DraggableStickerProps {
  label: string;
  sublabel?: string;
  bg: string;
  text: string;
  rotation?: number;
  className?: string;
  borderColor?: string;
}

export function DraggableSticker({
  label,
  sublabel,
  bg,
  text,
  rotation = -4,
  className = '',
  borderColor = '#0D0D0D',
}: DraggableStickerProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ pointerX: 0, pointerY: 0, originX: 0, originY: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setOffset({
      x: startRef.current.originX + (e.clientX - startRef.current.pointerX),
      y: startRef.current.originY + (e.clientY - startRef.current.pointerY),
    });
  };

  const onPointerUp = () => {
    setDragging(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 16;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setOffset((o) => ({ ...o, x: o.x - step }));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setOffset((o) => ({ ...o, x: o.x + step }));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOffset((o) => ({ ...o, y: o.y - step }));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOffset((o) => ({ ...o, y: o.y + step }));
    } else if (e.key === 'r' || e.key === 'R') {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div
      role="group"
      aria-label={`Movable sticker: ${label}. Use arrow keys or drag to move.`}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      style={{
        backgroundColor: bg,
        color: text,
        borderColor,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${dragging ? 0 : rotation}deg)`,
      }}
      className={`select-none touch-none border-2 px-3.5 py-2 inline-flex items-center gap-2.5 shadow-[4px_4px_0px_#0D0D0D] transition-shadow cursor-grab active:cursor-grabbing ${
        dragging ? 'z-40 shadow-[8px_8px_0px_#0D0D0D]' : 'z-20'
      } ${className}`}
    >
      <Move className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />
      <div className="leading-tight">
        <div className="font-mono-tech text-xs font-bold uppercase tracking-wider whitespace-nowrap">
          {label}
        </div>
        {sublabel && <div className="text-[11px] opacity-80 whitespace-nowrap">{sublabel}</div>}
      </div>
      {(offset.x !== 0 || offset.y !== 0) && (
        <button
          type="button"
          onClick={() => setOffset({ x: 0, y: 0 })}
          aria-label={`Reset ${label} sticker position`}
          className="ml-1 p-1 hover:opacity-100 opacity-70 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
