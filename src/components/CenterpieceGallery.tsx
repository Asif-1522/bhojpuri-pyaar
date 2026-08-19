import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Radio, Mail, Coffee, Sparkles, Volume2, Heart, Award, ArrowRight } from 'lucide-react';
import { playCycleBell, playRadioStatic, playCassetteClick, playTempleBell, playPaperRustle } from '../utils/audioSynth';

interface CenterpieceGalleryProps {
  onRingBell: () => void;
  onOpenPremPatra: () => void;
  bellCount: number;
}

type CenterpieceType = 'cycle' | 'radio' | 'letter' | 'chai';

export const CenterpieceGallery: React.FC<CenterpieceGalleryProps> = ({
  onRingBell,
  onOpenPremPatra,
  bellCount,
}) => {
  const [activeCenterpiece, setActiveCenterpiece] = useState<CenterpieceType>('cycle');
  const [isTuningRadio, setIsTuningRadio] = useState(false);
  const [radioFreq, setRadioFreq] = useState(102.3);
  const [bellRinging, setBellRinging] = useState(false);

  const handleRingCycleBell = () => {
    setBellRinging(true);
    playCycleBell();
    onRingBell();
    setTimeout(() => setBellRinging(false), 600);
  };

  const handleTuneRadio = () => {
    setIsTuningRadio(true);
    playRadioStatic(0.5);
    const freqs = [98.3, 100.1, 102.3, 104.8, 107.2];
    const nextIdx = (freqs.indexOf(radioFreq) + 1) % freqs.length;
    setRadioFreq(freqs[nextIdx]);
    setTimeout(() => setIsTuningRadio(false), 500);
  };

  return (
    <section id="bihari-pyaar-centerpiece-section" className="relative z-10 my-8 px-4 max-w-5xl mx-auto">
      {/* Object Selection Tabs - Sleek Interface */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 overflow-x-auto pb-2">
        <button
          id="centerpiece-tab-cycle"
          onClick={() => {
            playCassetteClick();
            setActiveCenterpiece('cycle');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeCenterpiece === 'cycle'
              ? 'bg-[#f27d26] text-[#120b08] shadow-[0_8px_20px_rgba(242,125,38,0.35)] scale-105'
              : 'sleek-glass text-[#f4e4bc]/80 hover:bg-white/10 border border-white/10'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>एटलास साइकिल (Atlas Cycle)</span>
        </button>

        <button
          id="centerpiece-tab-radio"
          onClick={() => {
            playRadioStatic(0.3);
            setActiveCenterpiece('radio');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeCenterpiece === 'radio'
              ? 'bg-[#f27d26] text-[#120b08] shadow-[0_8px_20px_rgba(242,125,38,0.35)] scale-105'
              : 'sleek-glass text-[#f4e4bc]/80 hover:bg-white/10 border border-white/10'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>मर्फी रेडियो (Valve Radio)</span>
        </button>

        <button
          id="centerpiece-tab-letter"
          onClick={() => {
            playPaperRustle();
            setActiveCenterpiece('letter');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeCenterpiece === 'letter'
              ? 'bg-[#f27d26] text-[#120b08] shadow-[0_8px_20px_rgba(242,125,38,0.35)] scale-105'
              : 'sleek-glass text-[#f4e4bc]/80 hover:bg-white/10 border border-white/10'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>डाक प्रेम-पत्र (Postcard)</span>
        </button>

        <button
          id="centerpiece-tab-chai"
          onClick={() => {
            playTempleBell();
            setActiveCenterpiece('chai');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeCenterpiece === 'chai'
              ? 'bg-[#f27d26] text-[#120b08] shadow-[0_8px_20px_rgba(242,125,38,0.35)] scale-105'
              : 'sleek-glass text-[#f4e4bc]/80 hover:bg-white/10 border border-white/10'
          }`}
        >
          <Coffee className="w-4 h-4" />
          <span>घाट की कुल्हड़ चाय</span>
        </button>
      </div>

      {/* Centerpiece Display Frame - Sleek Interface */}
      <div className="relative rounded-[32px] bg-white/5 backdrop-blur-2xl p-6 md:p-10 border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#f27d26]/10 rounded-full blur-3xl pointer-events-none"></div>

        <AnimatePresence mode="wait">
          {/* OBJECT 1: ATLAS CYCLE */}
          {activeCenterpiece === 'cycle' && (
            <motion.div
              key="cycle-object"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Illustration Canvas / SVG */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                <div className="relative w-full max-w-md aspect-[4/3] bg-gradient-to-b from-[#2b1724]/60 to-[#190d18]/90 rounded-2xl p-4 flex items-center justify-center border border-amber-500/20 shadow-inner">
                  {/* The Vintage Cycle SVG Art */}
                  <svg viewBox="0 0 400 280" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
                    <defs>
                      <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#e0e0e0" />
                        <stop offset="50%" stopColor="#8c8c8c" />
                        <stop offset="100%" stopColor="#3d3d3d" />
                      </linearGradient>
                      <linearGradient id="frameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8a2512" />
                        <stop offset="50%" stopColor="#c2410c" />
                        <stop offset="100%" stopColor="#5c1508" />
                      </linearGradient>
                      <radialGradient id="bellGlow">
                        <stop offset="0%" stopColor="#ffd700" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#ff8c00" stopOpacity="0.2" />
                      </radialGradient>
                    </defs>

                    {/* Ground shadow & Ganga stone reflection */}
                    <ellipse cx="200" cy="245" rx="160" ry="14" fill="rgba(0,0,0,0.5)" />

                    {/* REAR WHEEL */}
                    <g className="transform origin-[100px_195px] animate-[spin_18s_linear_infinite]">
                      <circle cx="100" cy="195" r="50" fill="none" stroke="#222" strokeWidth="8" />
                      <circle cx="100" cy="195" r="46" fill="none" stroke="url(#metalGrad)" strokeWidth="3" />
                      <circle cx="100" cy="195" r="6" fill="#silver" />
                      {/* Spokes */}
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, idx) => (
                        <line
                          key={`spoke-r-${idx}`}
                          x1="100"
                          y1="195"
                          x2={100 + 46 * Math.cos((angle * Math.PI) / 180)}
                          y2={195 + 46 * Math.sin((angle * Math.PI) / 180)}
                          stroke="rgba(200,200,200,0.5)"
                          strokeWidth="1"
                        />
                      ))}
                    </g>

                    {/* FRONT WHEEL */}
                    <g className="transform origin-[300px_195px] animate-[spin_18s_linear_infinite]">
                      <circle cx="300" cy="195" r="50" fill="none" stroke="#222" strokeWidth="8" />
                      <circle cx="300" cy="195" r="46" fill="none" stroke="url(#metalGrad)" strokeWidth="3" />
                      <circle cx="300" cy="195" r="6" fill="#silver" />
                      {/* Spokes */}
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, idx) => (
                        <line
                          key={`spoke-f-${idx}`}
                          x1="300"
                          y1="195"
                          x2={300 + 46 * Math.cos((angle * Math.PI) / 180)}
                          y2={195 + 46 * Math.sin((angle * Math.PI) / 180)}
                          stroke="rgba(200,200,200,0.5)"
                          strokeWidth="1"
                        />
                      ))}
                    </g>

                    {/* CYCLE FRAME (Diamond classic Atlas roadster) */}
                    {/* Bottom Bracket to Rear Axle */}
                    <line x1="190" y1="195" x2="100" y2="195" stroke="url(#frameGrad)" strokeWidth="6" strokeLinecap="round" />
                    {/* Seat tube: BB to Seat Lug */}
                    <line x1="190" y1="195" x2="160" y2="115" stroke="url(#frameGrad)" strokeWidth="6" strokeLinecap="round" />
                    {/* Seat Stays: Seat Lug to Rear Axle */}
                    <line x1="160" y1="115" x2="100" y2="195" stroke="url(#frameGrad)" strokeWidth="4" />
                    {/* Down tube: BB to Head Tube */}
                    <line x1="190" y1="195" x2="275" y2="105" stroke="url(#frameGrad)" strokeWidth="6" strokeLinecap="round" />
                    {/* Top tube: Seat Lug to Head Tube */}
                    <line x1="160" y1="115" x2="275" y2="105" stroke="url(#frameGrad)" strokeWidth="5" />
                    {/* Head Tube & Front Fork */}
                    <line x1="275" y1="90" x2="275" y2="115" stroke="url(#frameGrad)" strokeWidth="7" />
                    <line x1="275" y1="115" x2="300" y2="195" stroke="url(#frameGrad)" strokeWidth="5" strokeLinecap="round" />

                    {/* Chain Cover (Iconic Indian Atlas Full Chain Cover) */}
                    <path d="M100,195 Q145,182 195,185 Q205,195 195,205 Q145,208 100,195 Z" fill="#1f1816" stroke="#d97736" strokeWidth="1.5" />
                    <circle cx="190" cy="195" r="14" fill="#333" stroke="url(#metalGrad)" strokeWidth="2" />
                    <circle cx="190" cy="195" r="4" fill="#fff" />
                    {/* Pedal crank */}
                    <line x1="190" y1="195" x2="200" y2="215" stroke="url(#metalGrad)" strokeWidth="3" />
                    <rect x="195" y="213" width="12" height="5" rx="2" fill="#111" />

                    {/* REAR CARRIER (For the beloved passenger) */}
                    <path d="M120,130 L70,130 L100,195" fill="none" stroke="url(#metalGrad)" strokeWidth="3" />
                    <rect x="75" y="127" width="70" height="4" rx="2" fill="#2d1c14" stroke="#d97736" strokeWidth="1" />
                    {/* Gamchha tied on carrier */}
                    <path d="M110,126 C115,120 125,120 130,126 C135,133 130,148 135,155" fill="none" stroke="#dc2626" strokeWidth="3" strokeDasharray="3,1" />

                    {/* SADDLE (Sprung leather saddle) */}
                    <path d="M140,110 C145,102 175,102 180,110 C175,115 155,115 140,110 Z" fill="#2e140d" stroke="#5c2618" strokeWidth="1.5" />
                    <circle cx="150" cy="115" r="3" fill="none" stroke="url(#metalGrad)" strokeWidth="1.5" />

                    {/* HANDLEBAR */}
                    <path d="M275,90 L275,75 C275,68 285,68 290,75 L305,85" fill="none" stroke="url(#metalGrad)" strokeWidth="4" strokeLinecap="round" />
                    <rect x="298" y="80" width="12" height="6" rx="2" fill="#111" />

                    {/* THE RED ROSE IN BASKET */}
                    <g transform="translate(290, 75)">
                      <circle cx="0" cy="0" r="7" fill="#e11d48" />
                      <circle cx="-2" cy="-2" r="4" fill="#be123c" />
                      <circle cx="2" cy="1" r="3" fill="#f43f5e" />
                      <path d="M0,5 Q-5,15 -10,22" stroke="#15803d" strokeWidth="2" fill="none" />
                      <path d="M-4,12 C-8,10 -10,14 -4,14" fill="#16a34a" />
                    </g>

                    {/* THE CHROME BELL (CLICKABLE) */}
                    <g 
                      transform="translate(275, 68)"
                      className="cursor-pointer group"
                      onClick={handleRingCycleBell}
                    >
                      {bellRinging && (
                        <>
                          <circle cx="0" cy="0" r="18" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.8" className="animate-ping" />
                          <circle cx="0" cy="0" r="28" fill="none" stroke="#fbbf24" strokeWidth="1.5" opacity="0.5" className="animate-ping" />
                        </>
                      )}
                      <circle cx="0" cy="0" r="10" fill="url(#metalGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                      <circle cx="-2" cy="-2" r="3" fill="#fff" opacity="0.6" />
                      <line x1="-5" y1="8" x2="-8" y2="12" stroke="#333" strokeWidth="2" />
                    </g>
                  </svg>

                  {/* Interactive Bell Floating Tag */}
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <button
                      id="interactive-svg-bell-btn"
                      onClick={handleRingCycleBell}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/40 text-xs font-semibold hover:bg-amber-500/40 active:scale-95 transition-all shadow-md cursor-pointer animate-pulse"
                    >
                      <Bell className={`w-3.5 h-3.5 ${bellRinging ? 'rotate-45 text-amber-300' : ''}`} />
                      <span>टन-टन घंटी बजाएँ!</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full max-w-md mt-3 px-2 text-xs text-amber-200/70 font-mono">
                  <span>🚲 मॉडल: Atlas Gold Line (१९९५)</span>
                  <span>🔔 रिंग्स: {bellCount} बार</span>
                </div>
              </div>

              {/* Story & Authentic Bihari Details */}
              <div className="lg:col-span-5 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8a2a1b]/60 text-amber-200 text-xs font-medium border border-orange-500/30">
                  <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                  <span>पहला सफर • Double-Seat Romance</span>
                </div>

                <h3 className="font-rozha text-2xl sm:text-3xl text-[#ffe3b8]">
                  साइकिल के करियर पर बइठा के…
                </h3>

                <p className="text-sm text-[#e8cfbe] font-kalam leading-relaxed">
                  “जब ना मोबाइल फोन रहे ना सोशल मीडिया, त खाली एगो साइकिल अउर दिल में बेपनाह मुहब्बत रहे। ओही कैरियर पर बइठ के पूरा पटना नाप लिहल जात रहे…”
                </p>

                <div className="space-y-2 pt-2 border-t border-amber-500/20">
                  <div className="flex items-start gap-2.5 text-xs text-amber-100/90">
                    <span className="text-[#d97736] font-bold">१.</span>
                    <span><strong>सीक्रेट कोड:</strong> गली के मोड़ पर दू बेर घंटी के मतलब — "हम आ गइनी, छत पर आवऽ।"</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-amber-100/90">
                    <span className="text-[#d97736] font-bold">२.</span>
                    <span><strong>किताब के नीचे गुलाब:</strong> आगे वाली टोकरी में राखी फिजिक्स के किताब में लुकायल लाल गुलाब।</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-amber-100/90">
                    <span className="text-[#d97736] font-bold">३.</span>
                    <span><strong>गमछा के छाँव:</strong> जेठ के दुपहरी में पसीना पोछ के मुस्कुराए के सादगी।</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="cycle-story-action-btn"
                    onClick={handleRingCycleBell}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#b4481c] to-[#d97736] text-white font-medium text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Bell className="w-4 h-4" />
                    <span>घंटी बजा के याद ताजा करीं (Press Space)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* OBJECT 2: MURPHY / BUSH VALVE RADIO */}
          {activeCenterpiece === 'radio' && (
            <motion.div
              key="radio-object"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                {/* Vintage Radio Box Illustration */}
                <div className="relative w-full max-w-md aspect-[4/3] bg-[#2a170f] rounded-2xl p-6 border-4 border-[#522915] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between">
                  {/* Wooden Grain Overlay */}
                  <div className="absolute inset-0 rounded-xl opacity-20 pointer-events-none bg-[radial-gradient(#d97736_1px,transparent_1px)] [background-size:16px_16px]"></div>

                  {/* Radio Brand Badge */}
                  <div className="flex items-center justify-between border-b border-amber-900/60 pb-2">
                    <span className="font-cinzel text-amber-300 font-bold tracking-widest text-sm flex items-center gap-1.5">
                      <Radio className="w-4 h-4 text-amber-400" />
                      MURPHY VINTAGE
                    </span>
                    <span className="text-[10px] text-amber-400/80 font-mono bg-black/40 px-2 py-0.5 rounded">
                      ALL-VALVE 1988
                    </span>
                  </div>

                  {/* Glowing Tuning Dial Window */}
                  <div className="relative h-24 bg-[#140c06] rounded-lg border-2 border-[#80421e] p-3 overflow-hidden shadow-inner flex flex-col justify-between">
                    {/* Warm Backlit Glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-amber-500/15 via-orange-500/10 to-transparent pointer-events-none"></div>

                    <div className="flex justify-between text-[11px] font-mono text-amber-300/80 font-bold">
                      <span>MW: 550 - 1600 kHz</span>
                      <span className="text-emerald-400 animate-pulse">● VIVIDH BHARATI</span>
                      <span>SW: 19 - 49 m</span>
                    </div>

                    {/* Frequency Scale Marks */}
                    <div className="relative w-full h-8 flex items-center justify-between px-2">
                      {[88, 92, 96, 100, 102.3, 104, 108].map((f) => (
                        <div key={f} className="flex flex-col items-center">
                          <div className={`w-[1.5px] ${f === 102.3 ? 'h-6 bg-red-400' : 'h-3 bg-amber-400/50'}`}></div>
                          <span className={`text-[9px] font-mono ${f === 102.3 ? 'text-red-300 font-bold' : 'text-amber-200/60'}`}>{f}</span>
                        </div>
                      ))}

                      {/* Moving Dial Needle */}
                      <motion.div
                        animate={{
                          left: `${((radioFreq - 88) / (108 - 88)) * 90 + 5}%`,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                        className="absolute top-0 bottom-0 w-[2px] bg-red-500 shadow-[0_0_8px_#ef4444] z-10"
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-amber-200/60 font-mono">
                      <span>पटना केंद्र • १०२.३ मेगाहर्ट्ज़</span>
                      <span>SIGNAL: EXCELLENT</span>
                    </div>
                  </div>

                  {/* Speaker Grill & Knobs */}
                  <div className="flex items-center justify-between gap-4 pt-2">
                    {/* Fabric Speaker Grill with VU Bars */}
                    <div className="flex-1 h-16 bg-[#1a0f0a] rounded-lg border border-amber-900/60 p-2 flex items-center justify-center gap-1.5 overflow-hidden">
                      <div className="w-1.5 bg-amber-500 rounded-full animate-equalizer-1"></div>
                      <div className="w-1.5 bg-orange-400 rounded-full animate-equalizer-2"></div>
                      <div className="w-1.5 bg-red-500 rounded-full animate-equalizer-3"></div>
                      <div className="w-1.5 bg-amber-400 rounded-full animate-equalizer-4"></div>
                      <div className="w-1.5 bg-emerald-500 rounded-full animate-equalizer-5"></div>
                      <div className="w-1.5 bg-amber-500 rounded-full animate-equalizer-2"></div>
                    </div>

                    {/* Rotary Control Knobs */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleTuneRadio}
                        className="flex flex-col items-center gap-1 group cursor-pointer"
                      >
                        <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#402213] to-[#1a0a04] border-2 border-amber-700/80 shadow-md flex items-center justify-center group-hover:scale-105 active:rotate-45 transition-all">
                          <div className="w-1.5 h-4 bg-amber-300 rounded-sm"></div>
                        </div>
                        <span className="text-[10px] text-amber-300 font-mono">ट्यूनर</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-md mt-3 flex justify-between text-xs text-amber-200/70 font-mono px-2">
                  <span>📻 वर्तमान स्टेशन: {radioFreq} MHz</span>
                  <span>🎙️ कार्यक्रम: आप की फरमाइश</span>
                </div>
              </div>

              {/* Story */}
              <div className="lg:col-span-5 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8a2a1b]/60 text-amber-200 text-xs font-medium border border-orange-500/30">
                  <Radio className="w-3 h-3 text-amber-300" />
                  <span>आकाशवाणी पटना • Farmaish Memories</span>
                </div>

                <h3 className="font-rozha text-2xl sm:text-3xl text-[#ffe3b8]">
                  रेडियो पर आप की फरमाइश…
                </h3>

                <p className="text-sm text-[#e8cfbe] font-kalam leading-relaxed">
                  “रात के आठ बजे जब विविध भारती पर पुराना नगमा बजत रहे, त पूरा मोहल्ला छत पर आ जात रहे। मन ही मन प्रार्थना होत रहे कि काश आज उनकर भेजल गाना बज जाव!”
                </p>

                <div className="space-y-2 pt-2 border-t border-amber-500/20 text-xs text-amber-100/90">
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">१.</span>
                    <span><strong>पोस्टकार्ड फरमाइश:</strong> १५ पैसे के पोस्टकार्ड पर लिखल गुप्त पैगाम।</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">२.</span>
                    <span><strong>सिग्नेचर ट्यून:</strong> आकाशवाणी के बांसुरी वाली तान जे रोंगटे खड़े कर दे।</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">३.</span>
                    <span><strong>रात के सन्नाटा:</strong> छत पर चादर ओढ़ के चोरी-छिपे बजत ट्रांजिस्टर।</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="radio-tune-btn"
                    onClick={handleTuneRadio}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#993b16] to-[#c2511c] text-white font-medium text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Radio className="w-4 h-4" />
                    <span>स्टेशन बदलो / Radio Crackle (Press R)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* OBJECT 3: PREM PATRA (POSTCARD) */}
          {activeCenterpiece === 'letter' && (
            <motion.div
              key="letter-object"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                {/* Postcard Presentation */}
                <div 
                  onClick={() => {
                    playPaperRustle();
                    onOpenPremPatra();
                  }}
                  className="relative w-full max-w-md aspect-[4/3] paper-texture text-stone-900 rounded-xl p-5 shadow-2xl border-2 border-[#cbb085] cursor-pointer hover:rotate-1 hover:scale-[1.02] transition-all flex flex-col justify-between group"
                >
                  {/* Vintage Postal Stamp & Seal */}
                  <div className="flex justify-between items-start border-b border-stone-400/40 pb-2">
                    <div className="text-left">
                      <span className="font-yatra text-red-900 font-bold text-sm block">
                        भारतीय डाक पत्र • INLAND LETTER
                      </span>
                      <span className="text-[10px] text-stone-600 font-mono">
                        डाक घर: पटना जी.पी.ओ. (GPO)
                      </span>
                    </div>

                    {/* Stamp & Postmark */}
                    <div className="relative flex items-center">
                      <div className="w-10 h-12 bg-amber-700/80 rounded border border-amber-900 flex flex-col items-center justify-center text-white text-[8px] font-mono shadow-sm">
                        <span>INDIA</span>
                        <span className="text-xs font-bold">15 p</span>
                        <span>गंगा</span>
                      </div>
                      {/* Round Black Ink Postmark */}
                      <div className="absolute -left-4 w-12 h-12 rounded-full border-2 border-stone-800/60 flex items-center justify-center text-[7px] font-mono text-stone-800/70 rotate-[-20deg]">
                        PATNA G.P.O.<br />1997
                      </div>
                    </div>
                  </div>

                  {/* Snippet of Handwritten Letter */}
                  <div className="my-2 text-left space-y-1">
                    <p className="font-kalam text-xs text-blue-900 font-bold">
                      प्रियतम, गंगा जी के पावन लहरन जइसन प्यार...
                    </p>
                    <p className="font-kalam text-[11px] text-stone-700 leading-snug line-clamp-3">
                      “हमर एच.सी. वर्मा के किताब में आजो रउआ हाथ के दिहल सूखल गुलाब सुरक्षित बा। लोग कहेला कि जमाना बदल गइल, पर हमार ई बिहारी दिल आजो ओही कुल्हड़ वाली चाय के गरमाहट में बसल बा…”
                    </p>
                  </div>

                  {/* Red Wax Seal at bottom */}
                  <div className="flex items-center justify-between border-t border-stone-400/40 pt-2">
                    <span className="font-kalam text-[11px] text-stone-700">
                      प्रेषक: तोहार आपन (पटना)
                    </span>
                    <div className="flex items-center gap-1 text-xs text-rose-800 font-bold group-hover:translate-x-1 transition-transform">
                      <span>पूरा पत्र पढ़ें</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                <span className="text-xs text-amber-200/70 font-mono mt-3">
                  💌 पत्र खोलने के लिए कार्ड पर क्लिक करें
                </span>
              </div>

              {/* Story */}
              <div className="lg:col-span-5 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8a2a1b]/60 text-amber-200 text-xs font-medium border border-orange-500/30">
                  <Mail className="w-3 h-3 text-amber-300" />
                  <span>रॉयल ब्लू स्याही • Reynolds 045</span>
                </div>

                <h3 className="font-rozha text-2xl sm:text-3xl text-[#ffe3b8]">
                  कागज़ पर उकेरल अमर प्रेम…
                </h3>

                <p className="text-sm text-[#e8cfbe] font-kalam leading-relaxed">
                  “जब व्हाट्सएप के टिक ना रहे, त डाकिया बाबू के साइकिल के घंटी सुन के दिल के धड़कन बढ़ जात रहे। सात दिन के इंतजार के बाद मिले वाला उ पत्र जिनगी भर के थाती बन जात रहे…”
                </p>

                <div className="space-y-2 pt-2 border-t border-amber-500/20 text-xs text-amber-100/90">
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">१.</span>
                    <span><strong>चार कोना मोड़:</strong> पत्र के ऐसे मोड़ना कि बीच से सूखल फूल ना गिरे।</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">२.</span>
                    <span><strong>इत्र के खुशबू:</strong> गुलाब जल के छींटा जे सालों-साल महकत रहे।</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="open-full-letter-btn"
                    onClick={() => {
                      playPaperRustle();
                      onOpenPremPatra();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#9e3a19] to-[#c75522] text-white font-medium text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>पूरा प्रेम-पत्र पढ़ें / खुद लिखें (Press P)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* OBJECT 4: GHAT KA KULHAD CHAI */}
          {activeCenterpiece === 'chai' && (
            <motion.div
              key="chai-object"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                <div className="relative w-full max-w-md aspect-[4/3] bg-gradient-to-b from-[#38161f] to-[#180a13] rounded-2xl p-6 border border-amber-500/20 shadow-2xl flex items-center justify-center">
                  {/* Chai Visual */}
                  <div className="relative flex flex-col items-center">
                    {/* Animated Steam Clouds */}
                    <div className="absolute -top-12 flex gap-2">
                      <div className="w-3 h-8 bg-amber-100/30 rounded-full blur-sm animate-pulse"></div>
                      <div className="w-2.5 h-10 bg-amber-100/20 rounded-full blur-sm animate-pulse delay-150"></div>
                      <div className="w-3 h-7 bg-amber-100/25 rounded-full blur-sm animate-pulse delay-300"></div>
                    </div>

                    {/* Terracotta Kulhad SVG */}
                    <svg viewBox="0 0 160 180" className="w-40 h-44 drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
                      <defs>
                        <linearGradient id="clayGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#7a3419" />
                          <stop offset="40%" stopColor="#b4532a" />
                          <stop offset="80%" stopColor="#d97736" />
                          <stop offset="100%" stopColor="#57220e" />
                        </linearGradient>
                        <radialGradient id="teaSurface">
                          <stop offset="0%" stopColor="#8d4925" />
                          <stop offset="70%" stopColor="#5c260c" />
                          <stop offset="100%" stopColor="#3d1606" />
                        </radialGradient>
                      </defs>

                      {/* Clay Cup Silhouette */}
                      <path
                        d="M30,35 Q20,130 50,165 Q80,172 110,165 Q140,130 130,35 Z"
                        fill="url(#clayGrad)"
                      />

                      {/* Textured Ribs on Kulhad */}
                      <path d="M33,65 Q80,75 127,65" fill="none" stroke="#5a2210" strokeWidth="2" />
                      <path d="M38,100 Q80,110 122,100" fill="none" stroke="#5a2210" strokeWidth="2" />
                      <path d="M44,135 Q80,143 116,135" fill="none" stroke="#5a2210" strokeWidth="1.5" />

                      {/* Steaming Tea Rim & Liquid */}
                      <ellipse cx="80" cy="35" rx="50" ry="14" fill="url(#teaSurface)" stroke="#4a1c0b" strokeWidth="2" />
                      <ellipse cx="80" cy="35" rx="42" ry="10" fill="#753514" opacity="0.9" />
                      {/* Cream Malai Swirl */}
                      <path d="M70,33 Q85,38 95,33" fill="none" stroke="#fae8b2" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                    </svg>

                    <span className="text-xs font-mono text-amber-300/80 mt-2">
                      ☕ सोंधी मिट्टी के सुगंध वाली कुल्हड़
                    </span>
                  </div>
                </div>
              </div>

              {/* Story */}
              <div className="lg:col-span-5 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8a2a1b]/60 text-amber-200 text-xs font-medium border border-orange-500/30">
                  <Coffee className="w-3 h-3 text-amber-300" />
                  <span>काली घाट • Gandhi Ghat Sunset</span>
                </div>

                <h3 className="font-rozha text-2xl sm:text-3xl text-[#ffe3b8]">
                  कुल्हड़ चाय अउर मौन बतकही…
                </h3>

                <p className="text-sm text-[#e8cfbe] font-kalam leading-relaxed">
                  “गंगा किनारे सांझ के वक़्त मिट्टी के कुल्हड़ में चाय के घूँट, अउर सामने बहती शांत गंगा। एक दूसरे से कुछ ना कह के भी सब कह देबे के सलीका…”
                </p>

                <div className="space-y-2 pt-2 border-t border-amber-500/20 text-xs text-amber-100/90">
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">१.</span>
                    <span><strong>सोंधी महक:</strong> पकी मिट्टी के कुल्हड़ जेमे चाय के स्वाद अमृत बन जाला।</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97736] font-bold">२.</span>
                    <span><strong>नाविक के गीत:</strong> दूर पानी में डगमगाती नाव पर गूँजत लोकगीत।</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      playTempleBell();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#943818] to-[#be4c19] text-white font-medium text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Coffee className="w-4 h-4" />
                    <span>गंगा आरती घंटा ध्वनि (Chime Bell)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
