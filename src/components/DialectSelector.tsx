import React, { useState } from 'react';
import { Languages, Volume2, Sparkles, Heart } from 'lucide-react';
import { DIALECT_PHRASES } from '../data/nostalgiaData';
import { playTempleBell } from '../utils/audioSynth';

export const DialectSelector: React.FC<{ onPetalBurst: () => void }> = ({ onPetalBurst }) => {
  const [activeTab, setActiveTab] = useState(0);
  const phrase = DIALECT_PHRASES[activeTab];

  const handleDialectSpeak = () => {
    playTempleBell();
    onPetalBurst();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(phrase.phrase);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section id="bihari-dialect-section" className="relative z-10 my-10 px-4 max-w-4xl mx-auto">
      <div className="rounded-[32px] bg-white/5 backdrop-blur-2xl p-6 sm:p-8 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full border border-[#f27d26]/30 bg-[#f27d26]/5 text-[#f27d26] text-[11px] font-mono uppercase tracking-widest mb-1">
              <Languages className="w-3.5 h-3.5" />
              <span>बिहारी बोलियों की मिठास • Sweet Dialects</span>
            </div>
            <h3 className="font-rozha text-2xl sm:text-3xl text-white">
              भाषा जौन दिल में सीधे उतर जाला…
            </h3>
          </div>

          {/* Dialect Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {DIALECT_PHRASES.map((dp, idx) => (
              <button
                key={dp.dialect}
                onClick={() => {
                  playTempleBell();
                  setActiveTab(idx);
                }}
                className={`px-3.5 py-1.5 rounded-2xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === idx
                    ? 'bg-[#f27d26] text-[#120b08] font-bold shadow-[0_4px_15px_rgba(242,125,38,0.35)]'
                    : 'sleek-glass text-[#f4e4bc]/80 hover:bg-white/10 border border-white/10'
                }`}
              >
                {dp.dialect}
              </button>
            ))}
          </div>
        </div>

        {/* Display Current Dialect Phrase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="text-xs font-mono text-[#f27d26] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f27d26] animate-ping"></span>
              <span>{phrase.dialect} DIALECT ARCHIVE</span>
            </div>

            <h4 className="font-rozha text-2xl sm:text-3xl text-white leading-snug">
              “{phrase.phrase}”
            </h4>

            <p className="text-xs sm:text-sm font-marcellus text-[#f4e4bc]/75 italic">
              {phrase.literal}
            </p>

            <p className="text-xs sm:text-sm font-kalam text-[#f4e4bc]/90 bg-white/5 p-3.5 rounded-2xl border border-white/5">
              <strong>अर्थ:</strong> {phrase.meaning}
            </p>

            <p className="text-xs text-[#f4e4bc]/60 font-mono">
              💡 <em>{phrase.example}</em>
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col items-center justify-center p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <button
              onClick={handleDialectSpeak}
              className="w-14 h-14 rounded-2xl bg-[#f27d26] text-[#120b08] flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer group mb-3"
              title="Listen to pronunciation & shower petals"
            >
              <Volume2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
            <span className="text-xs font-semibold text-white">
              आवाज़ में सुनिए
            </span>
            <span className="text-[10px] text-[#f4e4bc]/60 font-mono mt-0.5">
              Click to pronounce & shower love
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
