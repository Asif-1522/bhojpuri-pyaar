/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { HeaderHero } from './components/HeaderHero';
import { CenterpieceGallery } from './components/CenterpieceGallery';
import { RotatingQuotes } from './components/RotatingQuotes';
import { NostalgicMoments } from './components/NostalgicMoments';
import { DialectSelector } from './components/DialectSelector';
import { PremPatraModal } from './components/PremPatraModal';
import { GlassMusicPlayer } from './components/GlassMusicPlayer';
import { KeyboardShortcutsHint } from './components/KeyboardShortcutsHint';
import { FooterNostalgia } from './components/FooterNostalgia';
import { playCycleBell, playRadioStatic, playPaperRustle, playTempleBell } from './utils/audioSynth';

export default function App() {
  const [petalBurstTrigger, setPetalBurstTrigger] = useState(0);
  const [bellCount, setBellCount] = useState(0);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isRadioOn, setIsRadioOn] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Show a temporary floating toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const handleRingBell = () => {
    setBellCount((prev) => prev + 1);
    setPetalBurstTrigger((prev) => prev + 1);
    showToast('🔔 साइकिल की घंटी बजी: टन-टन! (Tring-Tring)');
  };

  const handlePetalBurst = () => {
    setPetalBurstTrigger((prev) => prev + 1);
    showToast('🌸 गुलाब व गेंदे की पंखुड़ियाँ बिखरीं...');
  };

  const handleRadioToggle = () => {
    const next = !isRadioOn;
    setIsRadioOn(next);
    if (next) {
      playRadioStatic(0.8);
      showToast('📻 विविध भारती १०२.३ मेगाहर्ट्ज़ ट्यून हो गया...');
    } else {
      showToast('📻 रेडियो बंद किया गया');
    }
  };

  const handleOpenLetter = () => {
    playPaperRustle();
    setIsLetterOpen(true);
  };

  // Keyboard Event Listeners for space, l, r, p
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        playCycleBell();
        handleRingBell();
      } else if (e.key === 'l' || e.key === 'L') {
        playTempleBell();
        handlePetalBurst();
      } else if (e.key === 'r' || e.key === 'R') {
        handleRadioToggle();
      } else if (e.key === 'p' || e.key === 'P') {
        handleOpenLetter();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRadioOn]);

  return (
    <div className="relative min-h-screen bg-[#120b08] text-[#f4e4bc] overflow-x-hidden font-serif selection:bg-[#f27d26] selection:text-white">
      {/* Sleek Radial Background */}
      <div className="fixed inset-0 pointer-events-none sleek-radial-bg z-0"></div>

      {/* Sleek Dot Grid Texture */}
      <div className="fixed inset-0 opacity-20 pointer-events-none sleek-dot-grid z-0"></div>

      {/* Background Interactive Particles Canvas */}
      <BackgroundCanvas petalBurstTrigger={petalBurstTrigger} />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#1c120c]/90 text-[#f4e4bc] text-xs sm:text-sm font-mono tracking-wide border border-[#f27d26]/40 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#f27d26] animate-ping"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sleek Top Archival Nav Bar */}
      <nav className="relative z-20 w-full max-w-6xl mx-auto pt-6 px-6 sm:px-12 flex justify-between items-start font-mono text-[10px] tracking-[0.2em] uppercase opacity-70 text-[#f4e4bc]">
        <div className="flex flex-col gap-1">
          <span className="text-[#f27d26] font-semibold">Location: Patna, Bihar</span>
          <span>Temp: 32°C • Humidity: 70%</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span>Est. 1998 • Nostalgia Archive</span>
          <span className="text-emerald-400">Status: Deeply In Love</span>
        </div>
      </nav>

      {/* Sleek Left & Right Vertical Archival Badges */}
      <div className="hidden xl:flex fixed top-1/2 left-4 -translate-y-1/2 flex-col gap-12 font-mono text-[9px] uppercase tracking-[0.5em] text-[#f4e4bc]/30 z-10 select-none pointer-events-none" style={{ writingMode: 'vertical-rl' }}>
        <span>Sondhi Mitti</span>
        <span>Pawan Purvaiya</span>
        <span>Arey Ka Ho!</span>
      </div>

      <div className="hidden xl:flex fixed top-1/2 right-4 -translate-y-1/2 flex-col gap-12 font-mono text-[9px] uppercase tracking-[0.5em] text-[#f4e4bc]/30 z-10 select-none pointer-events-none" style={{ writingMode: 'vertical-rl' }}>
        <span>Jiya Ho Bihar</span>
        <span>Dil Ke Dhadkan</span>
        <span>Prem Kahani</span>
      </div>

      {/* Fixed Keyboard Shortcuts Hint in Top Right */}
      <KeyboardShortcutsHint />

      {/* Main Content Sections */}
      <main className="relative z-10 pb-16">
        {/* 1. Header Hero with Grand Title & Status Bar */}
        <HeaderHero
          onRingBell={handleRingBell}
          onPetalBurst={handlePetalBurst}
          onOpenLetter={handleOpenLetter}
          onRadioToggle={handleRadioToggle}
          isRadioOn={isRadioOn}
          bellCount={bellCount}
        />

        {/* 2. Strong Central Visual & Illustrated Object Centerpiece */}
        <CenterpieceGallery
          onRingBell={handleRingBell}
          onOpenPremPatra={handleOpenLetter}
          bellCount={bellCount}
        />

        {/* 3. Rotating Nostalgic Quotes & Shayaris */}
        <RotatingQuotes onPetalBurst={handlePetalBurst} />

        {/* 4. The Nostalgia Vault - Six Authentic Bihari Moments */}
        <NostalgicMoments />

        {/* 5. Bihari Dialects & Sweet Language Showcase */}
        <DialectSelector onPetalBurst={handlePetalBurst} />

        {/* 6. Cultural Footer */}
        <FooterNostalgia onRingBell={handleRingBell} />
      </main>

      {/* 7. Prem Patra Inked Postcard Modal */}
      <PremPatraModal
        isOpen={isLetterOpen}
        onClose={() => setIsLetterOpen(false)}
        onPetalBurst={handlePetalBurst}
      />

      {/* 8. Fixed Bottom Glassmorphism YouTube Music Player */}
      <GlassMusicPlayer onPetalBurst={handlePetalBurst} />
    </div>
  );
}
