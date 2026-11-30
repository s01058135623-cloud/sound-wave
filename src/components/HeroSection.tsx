import React from 'react';
import { Play, Pause, Disc3, Clock, Sparkles, Volume2 } from 'lucide-react';
import { Track } from '../types/music';

interface HeroSectionProps {
  heroTrack: Track;
  isPlaying: boolean;
  isCurrentTrackPlaying: boolean;
  onPlayHeroTrack: () => void;
  onOpenTrackList: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroTrack,
  isPlaying,
  isCurrentTrackPlaying,
  onPlayHeroTrack,
  onOpenTrackList,
}) => {
  const isPlayingThisHero = isPlaying && isCurrentTrackPlaying;

  return (
    <section id="hero" className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-10 md:mb-12 select-none group">
      {/* Outer ambient glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#8A2BE2]/20 via-purple-600/10 to-transparent rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Hero Card Container */}
      <div className="relative min-h-[290px] sm:min-h-[360px] md:min-h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between p-5 sm:p-7 md:p-10">
        {/* Background Image with Parallax & Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroTrack.coverUrl}
            alt="Hero playlist cover"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          {/* Multi-layered Glassmorphism Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-[#121212]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/80 to-transparent" />
          <div className="absolute inset-0 backdrop-blur-[2px]" />
        </div>

        {/* TOP CONTENT: Context Kicker & Listening History Tag */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-medium text-neutral-300">
            <span className="text-[#c084fc] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              오늘의 맞춤 추천
            </span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span className="text-neutral-300">최근 청취 기반 큐레이션</span>
            <span aria-hidden="true" className="hidden sm:inline text-neutral-500">·</span>
            <span className="hidden sm:inline text-neutral-400">오전 10:45 마지막 재생</span>
          </div>

          {/* Hi-Res Master Studio Badge */}
          <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs text-purple-200 max-w-full">
            <Disc3 className={`w-3.5 h-3.5 text-[#c084fc] shrink-0 ${isPlayingThisHero ? 'animate-spin' : ''}`} />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-tight truncate">Studio Master 24bit/96kHz</span>
          </div>
        </div>

        {/* BOTTOM CONTENT: Main Copy, Track Specs, and Large Synchronized Play Button */}
        <div className="relative z-10 mt-8 sm:mt-10 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          {/* Copy Block */}
          <div className="max-w-2xl min-w-0">
            <p className="text-[clamp(0.75rem,1.8vw,1rem)] font-medium text-purple-300 tracking-wide mb-1.5 sm:mb-2">
              오전에 듣던 플레이리스트, 이어서 들을까요?
            </p>
            <h1 className="text-[clamp(1.5rem,4.8vw,3rem)] font-extrabold text-white tracking-tight text-balance leading-tight drop-shadow-md">
              Focus & Deep Work Mix
            </h1>
            <p className="mt-2 sm:mt-3 text-[clamp(0.8125rem,1.7vw,1rem)] text-neutral-300 leading-relaxed max-w-2xl break-keep">
              따뜻한 아날로그 신디사이저와 엠비언트 텍스처로 완성된 최고의 집중 사운드 트랙.
            </p>

            {/* Quiet metadata line without pills */}
            <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-neutral-400 font-medium">
              <span className="flex items-center gap-1.5 text-neutral-200">
                <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                14곡 수록 · 52분 재생
              </span>
              <span aria-hidden="true">·</span>
              <span>Ambient & Lo-Fi Beats</span>
              <span aria-hidden="true">·</span>
              <button
                onClick={onOpenTrackList}
                className="text-[#c084fc] hover:text-white underline underline-offset-4 transition-colors"
              >
                전체 트랙 보기
              </button>
            </div>
          </div>

          {/* RIGHT ACTION: Large Circular Play Button with Glowing Depth */}
          <div className="flex items-center gap-3 sm:gap-4 self-end md:self-auto shrink-0">
            {/* Live Visualizer Waves Indicator if hero is active */}
            {isPlayingThisHero && (
              <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-purple-500/30">
                <span className="w-1 h-5 bg-[#c084fc] rounded-full animate-bounce" />
                <span className="w-1 h-3 bg-[#8A2BE2] rounded-full animate-pulse" />
                <span className="w-1 h-6 bg-[#e879f9] rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1 h-4 bg-[#8A2BE2] rounded-full animate-pulse" />
                <span className="text-xs text-purple-200 font-medium ml-1.5">이어듣기 재생 중</span>
              </div>
            )}

            {/* Large Circular Play Button with Depth Shadow */}
            <button
              onClick={onPlayHeroTrack}
              aria-label={isPlayingThisHero ? '일시 정지' : '플레이리스트 이어서 재생'}
              className="relative group/btn w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-[#8A2BE2] hover:bg-[#9B42EC] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_10px_35px_rgba(138,43,226,0.65)] hover:shadow-[0_15px_50px_rgba(138,43,226,0.9)]"
            >
              {/* Outer pulsing ring when active */}
              {isPlayingThisHero && (
                <span className="absolute -inset-2 rounded-full border-2 border-[#c084fc]/50 animate-ping pointer-events-none" />
              )}

              {isPlayingThisHero ? (
                <Pause className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current text-white" />
              ) : (
                <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current text-white ml-0.5 sm:ml-1" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
