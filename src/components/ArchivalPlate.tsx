import { useState } from 'react';
import { Expand, ImageOff, X } from 'lucide-react';

interface ArchivalPlateProps {
  src: string;
  alt: string;
  plateLabel: string;
  caption: string;
  borderClass?: string;
  bgClass?: string;
  textClass?: string;
}

export function ArchivalPlate({
  src,
  alt,
  plateLabel,
  caption,
  borderClass = 'border-[#F4F1EA]/20',
  bgClass = 'bg-[#141414]',
  textClass = 'text-[#F4F1EA]/75',
}: ArchivalPlateProps) {
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <figure className={`border ${borderClass} ${bgClass} overflow-hidden`}>
        <div className="flex items-center justify-between px-3 py-2 border-b border-current/15">
          <span className={`font-mono-tech text-[11px] uppercase tracking-wider ${textClass}`}>
            {plateLabel}
          </span>
          {!failed && (
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={`Expand ${plateLabel}`}
              className={`inline-flex items-center gap-1 font-mono-tech text-[11px] hover:opacity-100 opacity-75 transition-opacity cursor-pointer ${textClass}`}
            >
              <Expand className="w-3.5 h-3.5" />
              Inspect
            </button>
          )}
        </div>
        {failed ? (
          <div className="aspect-video flex flex-col items-center justify-center p-6 text-center bg-[#1A1A1A] text-[#F4F1EA]/60">
            <ImageOff className="w-7 h-7 mb-2" />
            <p className="text-xs font-mono-tech">{plateLabel} unavailable</p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="block w-full text-left cursor-zoom-in overflow-hidden bg-[#0D0D0D]"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="w-full h-auto block hover:scale-[1.015] transition-transform duration-300"
            />
          </button>
        )}
        <figcaption className={`px-3 py-2.5 text-xs leading-relaxed border-t border-current/10 ${textClass}`}>
          {caption}
        </figcaption>
      </figure>

      {zoomed && !failed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={plateLabel}
          className="fixed inset-0 z-[100] bg-[#0D0D0D]/95 p-4 md:p-8 flex flex-col justify-center items-center"
          onClick={() => setZoomed(false)}
        >
          <div
            className="max-w-6xl w-full max-h-[90vh] flex flex-col border border-[#F4F1EA]/25 bg-[#121212]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#F4F1EA]/15">
              <span className="font-mono-tech text-xs text-[#C8FF00] uppercase tracking-wider">
                {plateLabel}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close image preview"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4F1EA] hover:text-[#C8FF00] px-2 py-1 cursor-pointer"
              >
                <X className="w-4 h-4" /> Close
              </button>
            </div>
            <div className="overflow-auto p-3 flex-1 bg-[#0D0D0D]">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block mx-auto"
              />
            </div>
            <p className="px-4 py-3 text-xs text-[#F4F1EA]/75 border-t border-[#F4F1EA]/15">
              {caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
