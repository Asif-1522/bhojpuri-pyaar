import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Heart, Send, Copy, Check, Sparkles, Feather, MapPin, Download } from 'lucide-react';
import { DEFAULT_PREM_PATRA } from '../data/nostalgiaData';
import { PremPatra } from '../types';
import { playPaperRustle, playTempleBell } from '../utils/audioSynth';

interface PremPatraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPetalBurst: () => void;
}

export const PremPatraModal: React.FC<PremPatraModalProps> = ({ isOpen, onClose, onPetalBurst }) => {
  const [activeTab, setActiveTab] = useState<'read' | 'write'>('read');
  const [patra, setPatra] = useState<PremPatra>(DEFAULT_PREM_PATRA);
  const [copied, setCopied] = useState(false);

  // Custom letter writer fields
  const [customReceiver, setCustomReceiver] = useState('');
  const [customSender, setCustomSender] = useState('');
  const [customCity, setCustomCity] = useState('PATNA G.P.O. • 800001');
  const [customBody, setCustomBody] = useState('');

  if (!isOpen) return null;

  const handleCopyLetter = () => {
    const content = `${patra.letterHindi}\n\n${patra.sender}\n${patra.location}\n${patra.stampCity}`;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    playTempleBell();
    onPetalBurst();
    setPatra({
      sender: customSender || 'तोहार आपन (Your Beloved)',
      receiver: customReceiver || 'प्रियतम (Dearest Beloved)',
      location: customCity,
      date: 'आज की पावन सांझ (Today’s Twilight)',
      letterHindi: customBody || `प्रिय ${customReceiver || 'हमसफ़र'},\n\nगंगा किनारे कुल्हड़ वाली चाय पीते हुए आज आपकी बहुत याद आई। यह दिल आज भी उस पुराने पटना के कॉलेज मोड़ पर आपकी एक मुस्कान का इंतज़ार करता है।\n\nसदा आपका...`,
      letterEnglish: `Dearest ${customReceiver || 'Beloved'},\n\nSitting by the sacred Ganga sipping kulhad chai, my thoughts drifted directly to your smile.\n\nForever Yours...`,
      stampCity: customCity,
    });
    setActiveTab('read');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-3xl my-8 bg-[#180f0a]/95 backdrop-blur-2xl rounded-[32px] p-6 sm:p-8 border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 text-[#f4e4bc]/70 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer z-10 border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 pr-12">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#f27d26]/10 border border-[#f27d26]/30 text-[#f27d26]">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-rozha text-2xl sm:text-3xl text-white">
                अमर डाक प्रेम-पत्र (Prem Patra)
              </h3>
              <p className="text-xs text-[#f4e4bc]/60 font-mono">
                Postcards from the heart of Bihar • 15 Paise Inland Letter
              </p>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="hidden sm:flex items-center gap-1.5 bg-white/5 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => {
                playPaperRustle();
                setActiveTab('read');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'read' ? 'bg-[#f27d26] text-[#120b08] font-bold shadow-md' : 'text-[#f4e4bc]/70 hover:text-white'
              }`}
            >
              पत्र पढ़ें
            </button>
            <button
              onClick={() => {
                playPaperRustle();
                setActiveTab('write');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'write' ? 'bg-[#f27d26] text-[#120b08] font-bold shadow-md' : 'text-[#f4e4bc]/70 hover:text-white'
              }`}
            >
              खुद लिखें
            </button>
          </div>
        </div>

        {/* CONTENT */}
        {activeTab === 'read' ? (
          <div className="space-y-6">
            {/* The Authentic Postcard Layout */}
            <div className="paper-texture text-stone-900 rounded-[24px] p-6 sm:p-8 shadow-2xl border-2 border-[#d3b88c] relative">
              {/* Postcard Header: Postal Seal & Stamp */}
              <div className="flex justify-between items-start border-b border-stone-400 pb-3 mb-4">
                <div>
                  <h4 className="font-yatra text-lg font-bold text-red-950">
                    भारतीय डाक • INLAND LETTER CARD
                  </h4>
                  <p className="text-xs text-stone-700 font-mono">
                    डाक प्रेषण: {patra.stampCity}
                  </p>
                  <p className="text-[11px] text-stone-600 font-mono">
                    दिनांक: {patra.date}
                  </p>
                </div>

                {/* Classic 15p Postal Stamp with River Art */}
                <div className="relative flex flex-col items-center">
                  <div className="w-14 h-16 bg-[#8a331c] rounded-xl border-2 border-[#5c1c0a] text-amber-100 p-1 flex flex-col items-center justify-between text-center shadow-md">
                    <span className="text-[8px] font-mono tracking-widest">BHARAT</span>
                    <span className="font-rozha text-base font-bold text-amber-200 leading-none">१५ पै.</span>
                    <span className="text-[7px] font-mono">गंगा तट</span>
                  </div>

                  {/* Circular Ink Postmark */}
                  <div className="absolute -left-6 top-3 w-14 h-14 rounded-full border-2 border-stone-900/60 flex flex-col items-center justify-center text-[7px] font-mono text-stone-900 rotate-[-15deg] pointer-events-none">
                    <span>PATNA</span>
                    <span>1997</span>
                    <span>POST</span>
                  </div>
                </div>
              </div>

              {/* Recipient */}
              <div className="mb-4">
                <span className="font-kalam text-sm font-bold text-blue-900">
                  प्रति: {patra.receiver}
                </span>
              </div>

              {/* Hindi Handwritten Body */}
              <div className="font-kalam text-sm sm:text-base text-stone-800 leading-relaxed whitespace-pre-line py-2 border-y border-stone-300">
                {patra.letterHindi}
              </div>

              {/* English Translation accordion */}
              <div className="mt-4 pt-3 text-xs text-stone-600 font-mono border-t border-dashed border-stone-400">
                <span className="font-bold text-stone-800 block mb-1">ENGLISH MEANING:</span>
                <p className="font-sans leading-relaxed text-stone-700 italic">
                  {patra.letterEnglish}
                </p>
              </div>

              {/* Footer Sender */}
              <div className="flex justify-between items-center mt-6 pt-2 border-t border-stone-300">
                <div className="font-kalam text-xs text-stone-700">
                  स्थान: {patra.location}
                </div>
                <div className="font-kalam text-sm font-bold text-red-900 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-red-800 text-red-800" />
                  <span>{patra.sender}</span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => {
                  playPaperRustle();
                  setActiveTab('write');
                }}
                className="px-4 py-2.5 rounded-2xl bg-white/5 text-[#f4e4bc] border border-white/10 text-xs sm:text-sm font-mono uppercase tracking-wider hover:bg-white/10 cursor-pointer flex items-center gap-1.5"
              >
                <Feather className="w-4 h-4 text-[#f27d26]" />
                <span>नया प्रेम-पत्र लिखें (Write Yours)</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyLetter}
                  className="px-5 py-2.5 rounded-2xl bg-[#f27d26] text-[#120b08] text-xs sm:text-sm font-bold font-mono uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'पत्र कॉपी हो गया!' : 'पत्र कॉपी करें'}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* WRITE MODE */
          <form onSubmit={handleGenerateCustom} className="space-y-4 text-left">
            <p className="text-xs text-[#f4e4bc]/80 font-kalam">
              आप अपने हमसफ़र के नाम एक ख़ास बिहारी प्रेम-पत्र लिख सकते हैं:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#f27d26] mb-1">
                  हमसफ़र / प्राप्तकर्ता का नाम (Recipient)
                </label>
                <input
                  type="text"
                  placeholder="उदा. चाँद जइसन हमसफ़र, प्रिया..."
                  value={customReceiver}
                  onChange={(e) => setCustomReceiver(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#f27d26] font-kalam"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#f27d26] mb-1">
                  आपका नाम (Sender)
                </label>
                <input
                  type="text"
                  placeholder="उदा. तोहार आपन, राहुल..."
                  value={customSender}
                  onChange={(e) => setCustomSender(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#f27d26] font-kalam"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#f27d26] mb-1">
                डाकघर व शहर (Post Office Seal)
              </label>
              <select
                value={customCity}
                onChange={(e) => setCustomCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1f130d] border border-white/10 text-white text-sm focus:outline-none focus:border-[#f27d26]"
              >
                <option value="PATNA G.P.O. • 800001">पटना जी.पी.ओ. (Patna GPO 800001)</option>
                <option value="DARBHANGA RAJ • 846004">दरभंगा राज (Darbhanga 846004)</option>
                <option value="GAYA HEAD POST • 823001">गया प्रधान डाकघर (Gaya 823001)</option>
                <option value="BHAGALPUR SILK G.P.O. • 812001">भागलपुर सिल्क पोस्ट (Bhagalpur 812001)</option>
                <option value="MUZAFFARPUR G.P.O. • 842001">मुजफ्फरपुर लीची पोस्ट (Muzaffarpur 842001)</option>
                <option value="MUNGER FORT POST • 811201">मुंगेर किला डाकघर (Munger 811201)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#f27d26] mb-1">
                दिल की बात / प्रेम संदेश (Letter Message in Hindi or Bhojpuri)
              </label>
              <textarea
                rows={4}
                placeholder="गंगा किनारे कुल्हड़ वाली चाय पीते हुए आज आपकी बहुत याद आई..."
                value={customBody}
                onChange={(e) => setCustomBody(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#f27d26] font-kalam leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('read')}
                className="px-4 py-2 rounded-2xl bg-white/5 text-[#f4e4bc]/80 text-xs font-mono uppercase hover:text-white cursor-pointer border border-white/10"
              >
                वापस
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-[#f27d26] text-[#120b08] font-bold text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg flex items-center gap-2 cursor-pointer font-mono uppercase tracking-wider"
              >
                <Send className="w-4 h-4" />
                <span>प्रेम-पत्र डाक में डालें (Generate Postcard)</span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
