import { X } from 'lucide-react';
import { ARCHIVE_DATA } from '../data/archive';

interface ConsoleEasterEggProps {
  open: boolean;
  onClose: () => void;
}

export function ConsoleEasterEgg({ open, onClose }: ConsoleEasterEggProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer note console"
      className="fixed inset-0 z-[100] bg-[#0D0D0D]/85 p-4 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#090B0A] border-2 border-[#1CFF6A] text-[#E6F4EA] font-mono-tech text-xs p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#1CFF6A]/30">
          <span className="text-[#1CFF6A] font-bold">archive-note.log</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close console note"
            className="text-[#E6F4EA]/70 hover:text-[#1CFF6A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5 leading-relaxed">
          <p className="text-[#1CFF6A]">&gt; hello curious human.</p>
          <p>&gt; You found the hidden note inside {ARCHIVE_DATA.person.name}’s 2026 Archive.</p>
          <p>&gt; Current vibe: still learning, still shipping, definitely respecting database migrations now.</p>
          <p>&gt; Fun fact: 147 samples downloaded. Zero beats finished. Amapiano log drum still waiting.</p>
          <p className="text-[#FFD83B]">&gt; 2026 was for experimenting. 2027 is for depth.</p>
        </div>

        <div className="mt-5 pt-3 border-t border-[#1CFF6A]/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 bg-[#1CFF6A] text-[#090B0A] font-bold cursor-pointer hover:bg-[#C8FF00]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
