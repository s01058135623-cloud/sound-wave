import React, { useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  VolumeX,
  Heart,
  ListMusic,
  Sliders,
  Sparkles
} from 'lucide-react';
import { Track } from '../types/music';

interface GlobalPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
  volume: number;
  isMuted: boolean;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onOpenQueue: () => void;
  onOpenEQ: () => void;
}

export const GlobalPlayer: React.FC<GlobalPlayerProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  currentTime,
  duration,
  onSeek,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  isFavorite,
  onToggleFavorite,
  onOpenQueue,
  onOpenEQ
}) => {
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const safeSecs = Math.max(0, Math.floor(secs));
    const m = Math.floor(safeSecs / 60);
    const s = safeSecs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(ratio * duration);
  };

  return (
    <footer
      aria-label="음악 재생 제어 플레이어"
      className="fixed bottom-0 left-0 right-0 z-50 h-[72px] sm:h-[80px] md:h-[90px] bg-[#141418]/95 backdrop-blur-2xl border-t border-white/10 px-2.5 sm:px-4 md:px-6 flex items-center justify-between gap-2 sm:gap-3 select-none shadow-[0_-10px_30px_rgba(0,0,0,0.6)]"
    >
      {/* Mobile/Tablet Compact Top-Edge Progress Bar */}
      <div
        onClick={(e) => {
          if (duration <= 0) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          onSeek(ratio * duration);
        }}
        className="md:hidden absolute top-0 left-0 right-0 h-1 bg-white/10 cursor-pointer"
        aria-label="재생 진행률"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8A2BE2] to-[#c084fc] transition-[width] duration-100 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* LEFT: Current Track Info & Hi-Res Badge */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 md:flex-none md:w-[220px] lg:w-[280px]">
        {/* Album Artwork with subtle glow */}
        <div className="relative group shrink-0 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl overflow-hidden bg-neutral-800 border border-white/10 shadow-md">
          <img
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
          />
          {/* Subtle spinning vinyl center indicator if playing */}
          {isPlaying && (
            <div className="absolute inset-0 bg-black/15 flex items-center justify-center pointer-events-none">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white/70 shadow-sm" />
            </div>
          )}
        </div>

        {/* Title, Artist, and Badges */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <h4 className="text-xs sm:text-sm font-semibold text-white truncate hover:text-[#c084fc] transition-colors cursor-pointer">
              {currentTrack.title}
            </h4>
            {currentTrack.isHiRes && (
              <span className="hidden sm:inline-block shrink-0 px-1.5 py-0.5 text-[9px] font-bold text-[#c084fc] bg-[#8A2BE2]/15 border border-[#8A2BE2]/40 rounded tracking-wider">
                FLAC
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-neutral-400 truncate mt-0.5">
            {currentTrack.artist}
          </p>
        </div>

        {/* Heart Favorite Button */}
        <button
          onClick={onToggleFavorite}
          title={isFavorite ? '좋아요 취소' : '좋아요 목록에 추가'}
          className={`p-1.5 sm:p-2 rounded-full transition-colors shrink-0 ${
            isFavorite
              ? 'text-rose-500 hover:text-rose-400'
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-white/5'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* CENTER: Player Controls & Progress Bar */}
      <div className="flex-none md:flex-1 md:max-w-[500px] lg:max-w-[620px] md:px-3 lg:px-6 flex flex-col items-center justify-center gap-1.5">
        {/* Buttons Row */}
        <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 lg:gap-6">
          {/* Shuffle */}
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            title={isShuffle ? '셔플 끄기' : '셔플 켜기'}
            className={`hidden sm:inline-flex transition-colors p-1.5 rounded-lg ${
              isShuffle ? 'text-[#a855f7]' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Shuffle className="w-4 h-4" />
          </button>

          {/* Previous Track */}
          <button
            onClick={onPrevTrack}
            title="이전 곡"
            className="text-neutral-300 hover:text-white transition-transform active:scale-90 p-1.5"
          >
            <SkipBack className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
          </button>

          {/* Main Play/Pause Button */}
          <button
            onClick={onTogglePlay}
            title={isPlaying ? '일시 정지' : '재생'}
            className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-white text-black hover:bg-neutral-200 transition-all duration-200 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.35)] hover:scale-105 active:scale-95 shrink-0"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-black" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-black ml-0.5" />
            )}
          </button>

          {/* Next Track */}
          <button
            onClick={onNextTrack}
            title="다음 곡"
            className="text-neutral-300 hover:text-white transition-transform active:scale-90 p-1.5"
          >
            <SkipForward className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
          </button>

          {/* Repeat */}
          <button
            onClick={() => {
              if (repeatMode === 'off') setRepeatMode('all');
              else if (repeatMode === 'all') setRepeatMode('one');
              else setRepeatMode('off');
            }}
            title={`반복: ${repeatMode}`}
            className={`hidden sm:inline-flex transition-colors p-1.5 rounded-lg relative ${
              repeatMode !== 'off' ? 'text-[#a855f7]' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Repeat className="w-4 h-4" />
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 text-[9px] font-black leading-none bg-[#8A2BE2] text-white px-0.5 rounded-full">
                1
              </span>
            )}
          </button>
        </div>

        {/* Progress Bar & Timestamps */}
        <div className="hidden md:flex w-full items-center gap-3">
          <span className="text-[11px] font-mono tabular-nums text-neutral-400 w-10 text-right">
            {formatTime(currentTime)}
          </span>

          <div
            ref={progressBarRef}
            onClick={handleProgressBarClick}
            onMouseEnter={() => setIsHoveringProgress(true)}
            onMouseLeave={() => setIsHoveringProgress(false)}
            className="relative flex-1 h-3 flex items-center cursor-pointer group"
          >
            {/* Background track */}
            <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden transition-all duration-200 group-hover:h-1.5">
              {/* Filled progress bar */}
              <div
                className="h-full bg-gradient-to-r from-[#8A2BE2] to-[#c084fc] rounded-full relative transition-[width] duration-100 ease-linear"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Scrubber thumb handle */}
            <div
              className={`absolute w-3 h-3 bg-white rounded-full shadow-md -translate-x-1/2 transition-opacity pointer-events-none ${
                isHoveringProgress || isPlaying ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
              style={{ left: `${progressPercent}%` }}
            />
          </div>

          <span className="text-[11px] font-mono tabular-nums text-neutral-400 w-10 text-left">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* RIGHT: Visualizer, Volume & Utilities */}
      <div className="flex items-center justify-end gap-1 sm:gap-2 lg:gap-3 shrink-0 md:w-[160px] lg:w-[280px]">
        {/* Animated Real-time Frequency Spectrum Bars */}
        <div
          title={isPlaying ? '음악 재생 중' : '일시정지됨'}
          className="hidden xl:flex items-end gap-[3px] h-5 px-2 py-1 rounded bg-white/5 border border-white/5"
        >
          <span
            className={`w-[3px] rounded-full bg-[#8A2BE2] transition-all ${
              isPlaying ? 'h-4 animate-pulse' : 'h-1.5 opacity-40'
            }`}
          />
          <span
            className={`w-[3px] rounded-full bg-[#c084fc] transition-all duration-300 ${
              isPlaying ? 'h-3 animate-bounce' : 'h-2 opacity-40'
            }`}
          />
          <span
            className={`w-[3px] rounded-full bg-[#8A2BE2] transition-all duration-500 ${
              isPlaying ? 'h-5 animate-pulse' : 'h-1 opacity-40'
            }`}
          />
          <span
            className={`w-[3px] rounded-full bg-[#e879f9] transition-all duration-200 ${
              isPlaying ? 'h-2.5 animate-bounce' : 'h-2 opacity-40'
            }`}
          />
        </div>

        {/* EQ Setting Toggle */}
        <button
          onClick={onOpenEQ}
          title="이퀄라이저 / 공간 음향 프리셋"
          className="hidden sm:inline-flex p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Sliders className="w-4 h-4" />
        </button>

        {/* Volume Controls */}
        <div className="hidden lg:flex items-center gap-2 group">
          <button
            onClick={onToggleMute}
            title={isMuted ? '음소거 해제' : '음소거'}
            className="text-neutral-400 hover:text-white transition-colors p-1"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-neutral-500" />
            ) : (
              <Volume2 className="w-4 h-4 text-neutral-300" />
            )}
          </button>

          {/* Volume Slider */}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="볼륨 조절"
            className="w-16 xl:w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#8A2BE2]"
          />
        </div>

        {/* Queue / Playlist Toggle */}
        <button
          onClick={onOpenQueue}
          title="재생 대기열 목록"
          className="p-1.5 sm:p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <ListMusic className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
