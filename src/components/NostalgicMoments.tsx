import React, { useState } from 'react';
import { Bike, BookHeart, Coffee, Radio, Send, Flame, Sparkles, MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import { NOSTALGIC_MEMORIES } from '../data/nostalgiaData';
import { playTempleBell, playCycleBell, playPaperRustle } from '../utils/audioSynth';

interface NostalgicMomentsProps {
  onSelectMoment?: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Bike: <Bike className="w-5 h-5" />,
  BookHeart: <BookHeart className="w-5 h-5" />,
  Coffee: <Coffee className="w-5 h-5" />,
  Radio: <Radio className="w-5 h-5" />,
  Send: <Send className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
};

export const NostalgicMoments: React.FC<NostalgicMomentsProps> = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
    if (id === 'm1') playCycleBell();
    else if (id === 'm2') playPaperRustle();
    else playTempleBell();
  };

  return (
    <section id="nostalgic-moments-section" className="relative z-10 my-12 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full border border-[#f27d26]/30 bg-[#f27d26]/5 text-[#f27d26] text-[11px] font-mono uppercase tracking-widest mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>स्मृतियों का संदूक • The Nostalgia Vault</span>
        </div>
        <h2 className="font-rozha text-3xl sm:text-4xl text-white">
          बिहारी मोहब्बत के छह अमर पल
        </h2>
        <p className="text-sm sm:text-base text-[#f4e4bc]/75 font-kalam mt-1">
          छोटे-छोटे किस्से, सादगी भरा प्यार, और वो दिन जब दिल बातों से नहीं, खामोशियों से जुड़ते थे…
        </p>
      </div>

      {/* Grid of Authentic Nostalgic Memory Cards - Sleek Interface */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {NOSTALGIC_MEMORIES.map((memory) => {
          const isExpanded = selectedId === memory.id;
          return (
            <div
              key={memory.id}
              onClick={() => handleCardClick(memory.id)}
              className={`rounded-[28px] p-6 backdrop-blur-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                isExpanded
                  ? 'border-[#f27d26]/60 bg-[#1f130e]/95 shadow-[0_20px_50px_rgba(0,0,0,0.6)] scale-[1.02]'
                  : 'bg-white/5 border-white/10 hover:border-[#f27d26]/40 hover:bg-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
              }`}
            >
              <div>
                {/* Top Badge & Era */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/30 font-mono text-[10px] uppercase tracking-wider">
                    {iconMap[memory.iconName] || <Sparkles className="w-3.5 h-3.5" />}
                    <span className="font-semibold">{memory.era}</span>
                  </div>
                  <span className="text-[10px] flex items-center gap-1 text-[#f4e4bc]/60 font-mono tracking-wide">
                    <MapPin className="w-3 h-3 text-[#f27d26]" />
                    {memory.location}
                  </span>
                </div>

                {/* Hindi Title & Subtitle */}
                <h3 className="font-rozha text-xl text-white group-hover:text-[#f27d26] transition-colors">
                  {memory.hindiTitle}
                </h3>
                <h4 className="text-xs font-medium text-[#f4e4bc]/70 font-marcellus mt-0.5">
                  {memory.title}
                </h4>

                {/* Tagline */}
                <p className="text-xs text-[#f4e4bc]/80 italic mt-2 border-l-2 border-[#f27d26] pl-2 font-kalam">
                  “{memory.tagline}”
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#f4e4bc]/85 font-body leading-relaxed mt-3">
                  {memory.description}
                </p>
              </div>

              {/* Bullet Details */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <div className="space-y-1.5">
                  {memory.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#f4e4bc]/80 font-mono text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f27d26]"></span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-[#f27d26] font-mono uppercase tracking-wider font-semibold pt-1">
                  <span>{isExpanded ? 'कम पढ़ें' : 'याद में डूबें'}</span>
                  <ArrowUpRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-0.5'}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
