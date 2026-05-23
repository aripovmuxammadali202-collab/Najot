import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, SkipForward, SkipBack, XCircle, Clock, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  title: string;
  author: string;
  duration: string;
  onClose: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ title, author, duration, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);

  // Simulate audio track progress when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + (0.5 * playbackSpeed);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setProgress(0);
  };

  return (
    <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 bg-zinc-950 border-2 border-orange-500/80 rounded-2xl p-5 shadow-[0_0_35px_rgba(249,115,22,0.4)] z-50 animate-slide-up text-white font-sans" id="audiobook-player-widget">
      
      {/* Header section with cover color style */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-900 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center font-bold text-black animate-spin duration-3000">
            📻
          </div>
          <div>
            <h4 className="text-xs font-bold text-neutral-100 line-clamp-1 leading-snug">{title}</h4>
            <span className="text-[9px] text-orange-400 font-mono">Audio Kitob mutolaasi</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-all cursor-pointer"
        >
          <XCircle size={15} />
        </button>
      </div>

      {/* Visual audio equalizer waves when active */}
      <div className="h-16 bg-zinc-900/60 border border-zinc-850 rounded-xl flex items-center justify-center gap-1.5 mb-4 px-4 overflow-hidden relative">
        {isPlaying ? (
          <div className="flex items-end justify-center gap-1 h-8">
            <span className="w-1 bg-orange-500 rounded animate-[pulse_0.7s_infinite] h-8" />
            <span className="w-1 bg-amber-500 rounded animate-[pulse_0.9s_infinite] h-6" />
            <span className="w-1 bg-orange-400 rounded animate-[pulse_0.6s_infinite] h-4" />
            <span className="w-1 bg-amber-400 rounded animate-[pulse_0.8s_infinite] h-7" />
            <span className="w-1 bg-orange-500 rounded animate-[pulse_0.5s_infinite] h-5" />
            <span className="w-1 bg-amber-600 rounded animate-[pulse_0.75s_infinite] h-8" />
            <span className="w-1 bg-orange-400 rounded animate-[pulse_0.85s_infinite] h-3" />
          </div>
        ) : (
          <span className="text-xs text-zinc-500 font-mono select-none">Musiqa o'ynatgich to'xtatilgan...</span>
        )}
      </div>

      {/* Progress track */}
      <div className="mt-2 font-mono">
        <div className="h-1.5 w-full bg-zinc-900 border border-zinc-850 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between text-[9px] text-zinc-550 mt-1">
          <span>{((progress / 100) * Number(duration.split(':')[0] || 15)).toFixed(0)}:00 dars</span>
          <span>{duration} daqiqa</span>
        </div>
      </div>

      {/* Audio controllers row */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          {/* Playback speeds */}
          <button
            onClick={() => setPlaybackSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : prev === 2 ? 0.5 : 1))}
            className="text-[10px] font-mono font-black text-orange-400 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded hover:border-orange-500 cursor-pointer"
          >
            {playbackSpeed}x Tezlik
          </button>
        </div>

        {/* Play/Pause */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="text-xs text-zinc-500 hover:text-white cursor-pointer font-mono"
            title="Qayta boshlash"
          >
            Qaytarish
          </button>
          <button
            onClick={handlePlayPause}
            className={`p-3 rounded-full flex items-center justify-center transform active:scale-95 transition-all text-black cursor-pointer bg-gradient-to-tr from-orange-500 to-amber-400 shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:opacity-90`}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-[1px]" />}
          </button>
        </div>

        {/* Volume status */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-1.5 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-zinc-700 text-zinc-400 hover:text-white cursor-pointer"
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>

      <p className="text-[10px] text-zinc-500 mt-4 text-center border-t border-zinc-900 pt-3 leading-tight font-sans">
        Quloqlaringizni yaxshilab o‘rnating. Ushbu audio asarlarni Najot Taʼlim metodikasi boʻyicha tushuntirilishidir.
      </p>
    </div>
  );
};
