import React from 'react';
import { Sparkles, Bell, Heart, Mail, Radio, Flame } from 'lucide-react';
import { playCycleBell, playTempleBell } from '../utils/audioSynth';

interface HeaderHeroProps {
  onRingBell: () => void;
  onPetalBurst: () => void;
  onOpenLetter: () => void;
  onRadioToggle: () => void;
  isRadioOn: boolean;
  bellCount: number;
}

export const HeaderHero: React.FC<HeaderHeroProps> = ({
  onRingBell,
  onPetalBurst,
  onOpenLetter,
  onRadioToggle,
  isRadioOn,
  bellCount,
}) => {
  return (
    <header id="bihari-pyaar-hero-header" className="relative z-10 pt-4 pb-6 px-4 max-w-6xl mx-auto text-center">
      {/* Chapter 01 Pill - Sleek Interface Theme */}
      <div className="mb-4 inline-flex items-center gap-2 px-4 py-1 border border-[#f27d26]/30 rounded-full text-[11px] uppercase tracking-widest font-mono text-[#f27d26] bg-[#f27d26]/5 shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-[#f27d26] animate-ping"></span>
        <span>Chapter 01: The First Sight • पहला दीदार</span>
      </div>

      {/* Grand Memorable Title - Sleek Interface */}
      <div className="relative inline-block my-2">
        <h1 
          id="main-bihari-pyaar-title"
          className="text-6xl sm:text-7xl md:text-[100px] leading-none mb-3 font-bold tracking-tight text-white drop-shadow-2xl font-rozha"
        >
          Bihari Pyaar
        </h1>
        <span className="block font-rozha text-2xl sm:text-3xl md:text-4xl text-[#f27d26] tracking-wide font-medium">
          बिहारी प्यार
        </span>
      </div>

      {/* Poetic Subheading */}
      <p className="max-w-2xl mx-auto mt-4 text-lg sm:text-2xl italic font-light text-[#f4e4bc]/80 leading-relaxed font-kalam">
        ‘तोहरा से प्रेम बा, गंगा किनारे की माटी के सोंधी खुशबू जइसन…’
      </p>

      {/* Sleek Hashtags from Design Theme */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 my-4 font-mono text-[11px] uppercase tracking-widest text-[#f4e4bc]/50">
        <span className="hover:text-[#f27d26] transition-colors">#GangaGhat</span>
        <span className="hover:text-[#f27d26] transition-colors">#CycleKiGhanti</span>
        <span className="hover:text-[#f27d26] transition-colors">#LittiChokha</span>
        <span className="hover:text-[#f27d26] transition-colors">#GamchaPrem</span>
      </div>

      {/* Quick Interactive Triggers in Sleek Aesthetic */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
        <button
          id="hero-ring-bell-btn"
          onClick={() => {
            playCycleBell();
            onRingBell();
          }}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#f27d26] text-[#120b08] hover:bg-[#ff8f3d] active:scale-95 transition-all shadow-[0_10px_25px_rgba(242,125,38,0.35)] text-xs sm:text-sm font-semibold cursor-pointer"
        >
          <Bell className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          <span>साइकिल की घंटी बजाएँ {bellCount > 0 && `(${bellCount})`}</span>
          <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded font-mono text-[#120b08]">Space</span>
        </button>

        <button
          id="hero-shower-petals-btn"
          onClick={onPetalBurst}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-2xl sleek-glass hover:bg-white/10 text-[#f4e4bc] active:scale-95 transition-all border border-white/10 text-xs sm:text-sm font-medium cursor-pointer"
        >
          <Heart className="w-4 h-4 text-rose-400 group-hover:scale-125 transition-transform fill-rose-400/30" />
          <span>गुलाब व गेंदा बरसाएँ</span>
          <span className="text-[10px] bg-black/40 px-1.5 py-0.5 rounded font-mono text-[#f27d26]">L</span>
        </button>

        <button
          id="hero-open-letter-btn"
          onClick={() => {
            playTempleBell();
            onOpenLetter();
          }}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-2xl sleek-glass hover:bg-white/10 text-[#f4e4bc] active:scale-95 transition-all border border-white/10 text-xs sm:text-sm font-medium cursor-pointer"
        >
          <Mail className="w-4 h-4 text-[#f27d26] group-hover:-translate-y-0.5 transition-transform" />
          <span>प्रेम-पत्र खोलें</span>
          <span className="text-[10px] bg-black/40 px-1.5 py-0.5 rounded font-mono text-[#f27d26]">P</span>
        </button>

        <button
          id="hero-radio-toggle-btn"
          onClick={onRadioToggle}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
            isRadioOn
              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 shadow-lg'
              : 'sleek-glass text-[#f4e4bc]/80 border-white/10 hover:bg-white/10'
          }`}
        >
          <Radio className={`w-4 h-4 ${isRadioOn ? 'text-emerald-400 animate-pulse' : 'text-[#f27d26]'}`} />
          <span>{isRadioOn ? '📻 रेडियो ऑन' : '📻 रेडियो ट्यून'}</span>
          <span className="text-[10px] bg-black/40 px-1.5 py-0.5 rounded font-mono text-[#f27d26]">R</span>
        </button>
      </div>
    </header>
  );
};
