import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote as QuoteIcon, ChevronLeft, ChevronRight, Copy, Check, Heart, Sparkles, Volume2 } from 'lucide-react';
import { NOSTALGIC_QUOTES } from '../data/nostalgiaData';
import { playTempleBell, playPaperRustle } from '../utils/audioSynth';

interface RotatingQuotesProps {
  onPetalBurst: () => void;
}

export const RotatingQuotes: React.FC<RotatingQuotesProps> = ({ onPetalBurst }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const quotes = NOSTALGIC_QUOTES;
  const currentQuote = quotes[currentIndex];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, quotes.length]);

  const handleNext = () => {
    playPaperRustle();
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const handlePrev = () => {
    playPaperRustle();
    setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const handleCopy = () => {
    const textToCopy = `"${currentQuote.hindi}"\n${currentQuote.translation}\n— बिहारी प्यार (Bihari Pyaar)`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleLike = (id: string) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    onPetalBurst();
    playTempleBell();
  };

  return (
    <section 
      id="rotating-quotes-section"
      className="relative z-10 my-10 px-4 max-w-4xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full border border-[#f27d26]/30 bg-[#f27d26]/5 text-[#f27d26] text-[11px] font-mono uppercase tracking-widest">
          <QuoteIcon className="w-3.5 h-3.5" />
          <span>अमर बिहारी शायरी व अल्फाज • Rotating Nostalgia</span>
        </div>
      </div>

      <div className="relative rounded-[32px] bg-white/5 backdrop-blur-2xl p-6 sm:p-8 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Subtle Archival Corner Stamp */}
        <div className="absolute top-4 left-6 text-[#f4e4bc]/20 font-mono text-[9px] uppercase tracking-[0.2em] select-none">
          ◆ MITHILA & MAGADH ◆
        </div>
        <div className="absolute top-4 right-6 text-[#f4e4bc]/20 font-mono text-[9px] uppercase tracking-[0.2em] select-none">
          ◆ BHOJPUR NOSTALGIA ◆
        </div>

        {/* Dynamic Quote Transition */}
        <div className="min-h-[160px] sm:min-h-[180px] flex flex-col justify-center items-center text-center my-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="space-y-4 max-w-2xl mx-auto"
            >
              {/* Dialect and Origin Pill */}
              <div className="flex items-center justify-center gap-2">
                <span className="px-3 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/30">
                  {currentQuote.dialect}
                </span>
                <span className="text-[#f4e4bc]/30 text-xs">•</span>
                <span className="text-xs text-[#f4e4bc]/60 font-mono">
                  {currentQuote.context}
                </span>
              </div>

              {/* Hindi Shayari Display */}
              <h2 className="font-rozha text-2xl sm:text-3xl md:text-4xl text-white leading-snug tracking-tight drop-shadow-md">
                “{currentQuote.hindi}”
              </h2>

              {/* Transliteration */}
              <p className="text-xs sm:text-sm text-[#f4e4bc]/75 italic font-marcellus">
                {currentQuote.transliteration}
              </p>

              {/* English Translation */}
              <p className="text-xs sm:text-sm text-[#f4e4bc]/90 font-kalam bg-white/5 py-2.5 px-4 rounded-2xl border border-white/5">
                {currentQuote.translation}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Controls Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-4">
          {/* Previous / Next buttons */}
          <div className="flex items-center gap-2">
            <button
              id="quote-prev-btn"
              onClick={handlePrev}
              className="p-2 rounded-xl sleek-glass hover:bg-white/10 text-[#f4e4bc] active:scale-95 transition-all cursor-pointer border border-white/10"
              title="Previous Quote"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="quote-next-btn"
              onClick={handleNext}
              className="p-2 rounded-xl sleek-glass hover:bg-white/10 text-[#f4e4bc] active:scale-95 transition-all cursor-pointer border border-white/10"
              title="Next Quote"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-[#f4e4bc]/60 ml-2">
              {currentIndex + 1} / {quotes.length}
            </span>
          </div>

          {/* Dots Indicator */}
          <div className="hidden sm:flex items-center gap-1.5">
            {quotes.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex ? 'w-6 bg-[#f27d26] shadow-[0_0_8px_#f27d26]' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Action Buttons: Like & Copy */}
          <div className="flex items-center gap-2">
            <button
              id="quote-like-btn"
              onClick={() => handleToggleLike(currentQuote.id)}
              className={`px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer border ${
                liked[currentQuote.id]
                  ? 'bg-rose-500/30 text-rose-300 border-rose-500/50'
                  : 'sleek-glass hover:bg-rose-500/20 text-[#f4e4bc] border-white/10'
              }`}
              title="Love this Shayari (Showers petals)"
            >
              <Heart className={`w-4 h-4 ${liked[currentQuote.id] ? 'fill-rose-400 text-rose-400' : ''}`} />
              <span className="hidden sm:inline">पसंद है</span>
            </button>

            <button
              id="quote-copy-btn"
              onClick={handleCopy}
              className="px-3 py-2 rounded-xl sleek-glass hover:bg-white/10 text-[#f4e4bc] flex items-center gap-1.5 text-xs transition-all cursor-pointer border border-white/10"
              title="Copy Quote"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'कॉपी हो गया' : 'कॉपी करें'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
