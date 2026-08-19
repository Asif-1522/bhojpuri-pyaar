import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Radio, Sparkles, Disc, Maximize2, Minimize2, ExternalLink, Music2, Waves } from 'lucide-react';
import { PLAYLIST_TRACKS } from '../data/nostalgiaData';
import { playCassetteClick, playRadioStatic, playTempleBell } from '../utils/audioSynth';

interface GlassMusicPlayerProps {
  onPetalBurst: () => void;
}

export const GlassMusicPlayer: React.FC<GlassMusicPlayerProps> = ({ onPetalBurst }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpandedVideo, setIsExpandedVideo] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ambientGanga, setAmbientGanga] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const track = PLAYLIST_TRACKS[currentTrackIndex];

  // YouTube video playback simulation and progress timer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 0.5;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying]);

  const handleTogglePlay = () => {
    playCassetteClick();
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      onPetalBurst();
    }
  };

  const handleNext = () => {
    playCassetteClick();
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST_TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    playCassetteClick();
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleToggleAmbient = () => {
    playTempleBell();
    setAmbientGanga(!ambientGanga);
  };

  return (
    <>
      {/* Expanded Video Drawer / Popover (Optional for full YouTube view) */}
      {isExpandedVideo && (
        <div className="fixed bottom-28 right-4 sm:right-8 z-40 w-80 sm:w-96 rounded-2xl overflow-hidden glass-panel-warm border border-amber-500/40 shadow-2xl p-3 animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-amber-500/20 text-xs text-amber-200">
            <span className="font-mono flex items-center gap-1.5">
              <Music2 className="w-3.5 h-3.5 text-amber-400" />
              YouTube Video Source
            </span>
            <button
              onClick={() => setIsExpandedVideo(false)}
              className="p-1 rounded-md bg-black/40 text-amber-200 hover:text-white cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-inner">
            <iframe
              ref={iframeRef}
              src={`https://www.youtube.com/embed/${track.youtubeId}?enablejsapi=1&autoplay=${isPlaying ? 1 : 0}&origin=${typeof window !== 'undefined' ? window.location.origin : ''}`}
              title="Bihari Pyaar YouTube Music Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-amber-200/70 font-mono mt-2 px-1">
            <span>ID: {track.youtubeId}</span>
            <a
              href={`https://youtu.be/${track.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>Open on YouTube</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Embedded hidden/active player controller */}
      <div className="hidden">
        <iframe
          src={`https://www.youtube.com/embed/${track.youtubeId}?enablejsapi=1&autoplay=${isPlaying ? 1 : 0}`}
          title="YouTube Background Audio Source"
          allow="autoplay"
        />
      </div>

      {/* Main Sleek Interface Glassmorphism Floating Player Bar */}
      <section className="fixed bottom-3 sm:bottom-6 left-0 right-0 flex justify-center z-40 px-3 pointer-events-none">
        <div
          id="glassmorphism-music-player"
          className="pointer-events-auto w-full max-w-[680px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-4 sm:p-5 flex items-center gap-3 sm:gap-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          {/* Sleek Square / Rounded-2xl Play Button from Design */}
          <button
            id="player-play-btn"
            onClick={handleTogglePlay}
            className="w-12 h-12 sm:w-14 sm:h-14 bg-[#f27d26] rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg text-[#120b08] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            title={isPlaying ? 'Pause Music' : 'Play YouTube Bihari Playlist'}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </button>

          {/* Middle: Track Title, Timestamp & Glowing Progress Bar */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-end mb-1.5">
              <div className="flex flex-col min-w-0 pr-2">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-mono text-[#f4e4bc]/50 mb-0.5">
                  Now playing • 102.3 MHz
                </span>
                <h3 className="text-sm sm:text-base font-medium text-white truncate">
                  {track.title}
                </h3>
              </div>
              <span className="font-mono text-[10px] sm:text-xs text-[#f4e4bc]/50 whitespace-nowrap">
                {isPlaying ? '02:45 / 04:12' : '00:00 / 04:12'}
              </span>
            </div>

            {/* Glowing Sleek Progress Bar */}
            <div
              className="h-1 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer relative"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                setProgress(Math.min(100, Math.max(0, pos * 100)));
              }}
            >
              <div
                className="h-full bg-[#f27d26] rounded-full shadow-[0_0_10px_#f27d26] transition-all duration-300"
                style={{ width: `${Math.max(12, progress)}%` }}
              ></div>
            </div>
          </div>

          {/* Right Controls: Prev/Next & Video Popover */}
          <div className="flex items-center gap-1 sm:gap-2 pl-2 sm:pl-3 border-l border-white/10">
            <button
              id="player-prev-btn"
              onClick={handlePrev}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-[#f4e4bc] opacity-70 hover:opacity-100 active:scale-95 cursor-pointer"
              title="Previous Track"
            >
              <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              id="player-next-btn"
              onClick={handleNext}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-[#f4e4bc] opacity-70 hover:opacity-100 active:scale-95 cursor-pointer"
              title="Next Track"
            >
              <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={() => setIsExpandedVideo(!isExpandedVideo)}
              className={`p-2 rounded-full transition-colors active:scale-95 cursor-pointer ${
                isExpandedVideo ? 'bg-[#f27d26]/20 text-[#f27d26]' : 'hover:bg-white/10 text-[#f4e4bc] opacity-70 hover:opacity-100'
              }`}
              title="Toggle YouTube Video View"
            >
              <Music2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
