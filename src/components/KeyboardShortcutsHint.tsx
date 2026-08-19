import React, { useState } from 'react';
import { Keyboard, X, Bell, Heart, Radio, Mail, Sparkles } from 'lucide-react';

export const KeyboardShortcutsHint: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-4 right-4 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full sleek-glass text-xs font-mono text-[#f4e4bc] border border-white/10 hover:bg-white/10 active:scale-95 transition-all shadow-lg cursor-pointer"
          title="Interactive keyboard keys"
        >
          <Keyboard className="w-3.5 h-3.5 text-[#f27d26]" />
          <span className="hidden sm:inline">शॉर्टकट (Shortcuts)</span>
        </button>
      ) : (
        <div className="w-72 bg-[#1c120c]/95 backdrop-blur-2xl rounded-[24px] p-4 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-left animate-in fade-in zoom-in-95">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <Keyboard className="w-4 h-4 text-[#f27d26]" />
              <span>बिहारी इंटरेक्शन शॉर्टकट्स</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-[#f4e4bc]/60 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 text-xs text-[#f4e4bc]/90 font-mono">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5 text-[#f27d26]" />
                साइकिल घंटी
              </span>
              <kbd className="px-2 py-0.5 rounded-lg bg-black/50 border border-white/10 text-[#f27d26] font-bold">Space</kbd>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                गुलाब व गेंदा
              </span>
              <kbd className="px-2 py-0.5 rounded-lg bg-black/50 border border-white/10 text-rose-300 font-bold">L</kbd>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#f27d26]" />
                रेडियो क्रैकल
              </span>
              <kbd className="px-2 py-0.5 rounded-lg bg-black/50 border border-white/10 text-[#f27d26] font-bold">R</kbd>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#f27d26]" />
                प्रेम-पत्र खोलें
              </span>
              <kbd className="px-2 py-0.5 rounded-lg bg-black/50 border border-white/10 text-[#f27d26] font-bold">P</kbd>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
