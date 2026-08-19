import React from 'react';
import { Heart, Sparkles, Flame, Coffee, Bike } from 'lucide-react';
import { playTempleBell } from '../utils/audioSynth';

export const FooterNostalgia: React.FC<{ onRingBell: () => void }> = ({ onRingBell }) => {
  return (
    <footer className="relative z-10 mt-16 pb-36 pt-12 border-t border-white/10 text-center px-4 max-w-5xl mx-auto">
      {/* Decorative Archival Divider */}
      <div className="flex items-center justify-center gap-4 text-[#f27d26]/60 mb-6">
        <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#f27d26]/40"></div>
        <Flame className="w-5 h-5 text-[#f27d26] animate-pulse" />
        <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#f27d26]/40"></div>
      </div>

      <h3 className="font-rozha text-2xl text-white mb-2">
        “गंगा की पावन माटी, सादगी भरा इश्क़, और सदा के लिए बिहारी प्यार…”
      </h3>

      <p className="text-xs sm:text-sm text-[#f4e4bc]/70 font-kalam max-w-xl mx-auto leading-relaxed">
        समर्पित उन तमाम सादगी भरे पलों को जब प्रेम सोशल मीडिया के लाइक्स में नहीं, बल्कि साइकिल की घंटी और खामोश मुस्कानों में बसा करता था।
      </p>

      {/* Sleek Cultural Badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6 text-xs text-[#f4e4bc]/80 font-mono">
        <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10">
          📍 पटना • दरभंगा • गया • भागलपुर • मुंगेर
        </span>
        <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10">
          🌾 सरसों के खेत व गंगा के घाट
        </span>
        <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10">
          🎨 मिथिला मधुबनी विरासत
        </span>
      </div>

      <div className="mt-8 text-[11px] text-[#f4e4bc]/40 font-mono tracking-widest uppercase">
        Bihari Pyaar • Sleek Nostalgia Edition • Est. 1998
      </div>
    </footer>
  );
};
