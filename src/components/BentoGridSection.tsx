import React from 'react';
import {
  Play,
  Pause,
  TrendingUp,
  Sparkles,
  Radio,
  Flame,
  Headphones,
  Compass,
  ArrowUpRight
} from 'lucide-react';
import { Track } from '../types/music';
import {
  TRACK_DAILY_MIX,
  TRACK_RELEASE_RADAR,
  TRACK_COMMUNITY_PICK,
  CHART_TRACKS
} from '../data/mockTracks';

interface BentoGridSectionProps {
  currentTrack: Track;
  isPlaying: boolean;
  onSelectAndPlayTrack: (track: Track) => void;
  onOpenChartModal: () => void;
}

export const BentoGridSection: React.FC<BentoGridSectionProps> = ({
  currentTrack,
  isPlaying,
  onSelectAndPlayTrack,
  onOpenChartModal,
}) => {
  return (
    <section id="bentogrid" className="w-full mb-12 md:mb-16 select-none">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
            Curated For You
          </span>
          <h2 className="text-[clamp(1.25rem,3vw,1.875rem)] font-bold text-white tracking-tight mt-1">
            마이 믹스 & 디스커버리
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400">
          청취 알고리즘과 에디터가 엄선한 비대칭 벤토 큐레이션
        </p>
      </div>

      {/* Responsive Bento Grid: 1 col mobile, 2 cols tablet, 4 cols desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:auto-rows-[250px]">
        {/* CARD 1: [와이드형] 데일리 믹스 - "비 오는 화요일 퇴근길" */}
        <div
          onClick={() => onSelectAndPlayTrack(TRACK_DAILY_MIX)}
          className="group relative md:col-span-2 min-h-[205px] sm:min-h-[230px] lg:min-h-0 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer border border-white/10 glass-panel hover:border-purple-500/40 hover:-translate-y-1.5 transition-all duration-300 shadow-lg hover:shadow-[0_15px_35px_rgba(138,43,226,0.25)] flex flex-col justify-between p-5 sm:p-6"
        >
          {/* Background image with hover clarity */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={TRACK_DAILY_MIX.coverUrl}
              alt={TRACK_DAILY_MIX.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-75 contrast-110 group-hover:brightness-95 group-hover:scale-105 transition-all duration-500 ease-out"
            />
            {/* Scrim gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/95 via-[#121212]/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/70 via-transparent to-black/20" />
          </div>

          {/* Top content */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-neutral-300">
              <span className="text-[#c084fc] font-bold">데일리 믹스 01</span>
              <span aria-hidden="true" className="text-neutral-500">·</span>
              <span>오늘의 테마</span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-black/40 backdrop-blur-md border border-white/10 text-neutral-300 shrink-0">
              18곡 수록
            </span>
          </div>

          {/* Bottom content with play button */}
          <div className="relative z-10 flex items-end justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <h3 className="text-[clamp(1.125rem,2.5vw,1.5rem)] font-bold text-white tracking-tight group-hover:text-purple-200 transition-colors truncate">
                비 오는 화요일 퇴근길
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span>Lo-Fi & Chill Vibes</span>
                <span className="text-neutral-500">·</span>
                <span className="text-[11px] sm:text-xs text-neutral-400">Seoul Lo-Fi Collective</span>
              </p>
            </div>

            {/* Play Button at bottom right */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectAndPlayTrack(TRACK_DAILY_MIX);
              }}
              aria-label="데일리 믹스 재생"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#8A2BE2] hover:bg-[#9B42EC] text-white flex items-center justify-center shadow-[0_4px_20px_rgba(138,43,226,0.6)] group-hover:scale-110 active:scale-95 transition-all duration-200 shrink-0"
            >
              {currentTrack.id === TRACK_DAILY_MIX.id && isPlaying ? (
                <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              ) : (
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
              )}
            </button>
          </div>
        </div>

        {/* CARD 2: [정방형] 신곡 레이더 - 팔로우한 아티스트의 신보 모음 */}
        <div
          onClick={() => onSelectAndPlayTrack(TRACK_RELEASE_RADAR)}
          className="group relative md:col-span-1 min-h-[200px] sm:min-h-[220px] lg:min-h-0 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer border border-white/10 glass-panel hover:border-purple-500/40 hover:-translate-y-1.5 transition-all duration-300 shadow-lg hover:shadow-[0_15px_30px_rgba(138,43,226,0.2)] flex flex-col justify-between p-5"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={TRACK_RELEASE_RADAR.coverUrl}
              alt={TRACK_RELEASE_RADAR.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-70 group-hover:brightness-90 group-hover:scale-110 transition-all duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/95 via-[#121212]/50 to-transparent" />
          </div>

          {/* Top content */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-bold text-[#c084fc] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 신곡 레이더
            </span>
            <span className="text-[10px] font-semibold text-neutral-300 bg-white/10 px-2 py-0.5 rounded-full backdrop-blur-md">
              NEW
            </span>
          </div>

          {/* Bottom info */}
          <div className="relative z-10">
            <p className="text-[11px] sm:text-xs text-neutral-300 font-medium">팔로우한 아티스트</p>
            <h3 className="text-[clamp(1rem,2vw,1.125rem)] font-bold text-white tracking-tight mt-0.5 leading-snug group-hover:text-purple-200 transition-colors">
              Sora & The Echoes
            </h3>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10 gap-2">
              <span className="text-xs text-neutral-400 truncate">
                Midnight Tape (EP)
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectAndPlayTrack(TRACK_RELEASE_RADAR);
                }}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#8A2BE2] text-white flex items-center justify-center transition-colors shrink-0"
              >
                {currentTrack.id === TRACK_RELEASE_RADAR.id && isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* CARD 3: [세로 확장형] 실시간 차트 - "실시간 Top 10" */}
        <div className="group relative md:col-span-2 lg:col-span-1 lg:row-span-2 rounded-2xl sm:rounded-3xl overflow-hidden border border-purple-500/30 bg-gradient-to-b from-[#8A2BE2]/30 via-[#2a134a]/40 to-[#121212]/95 backdrop-blur-2xl p-5 md:p-6 flex flex-col justify-between hover:border-purple-400/60 transition-all duration-300 shadow-[0_10px_30px_rgba(138,43,226,0.18)]">
          {/* Subtle decorative purple glow ball in corner */}
          <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#8A2BE2]/30 rounded-full blur-2xl pointer-events-none" />

          {/* Header */}
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#e879f9]">
                <Flame className="w-4 h-4 fill-current text-[#e879f9]" />
                <span>HOT CHART</span>
              </div>
              <span className="text-[10px] text-neutral-400 font-mono">LIVE UPDATE</span>
            </div>
            <h3 className="text-[clamp(1.25rem,2.5vw,1.5rem)] font-black text-white tracking-tight mt-1.5">
              실시간 Top 10
            </h3>
            <p className="text-xs text-purple-200/80 mt-1">
              지금 대한민국에서 가장 많이 스트리밍 중인 트랙
            </p>
          </div>

          {/* Chart Listing (Rank 1, 2, 3, 4) */}
          <div className="relative z-10 my-4 flex-1 flex flex-col justify-center gap-2.5 sm:gap-3">
            {CHART_TRACKS.map((t) => {
              const isThisPlaying = currentTrack.id === t.id && isPlaying;
              return (
                <div
                  key={t.id}
                  onClick={() => onSelectAndPlayTrack(t)}
                  className={`group/item p-2.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-2.5 sm:gap-3 ${
                    isThisPlaying
                      ? 'bg-purple-600/25 border-[#8A2BE2]/60 shadow-md'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15'
                  }`}
                >
                  {/* Left: Rank & Info */}
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <span
                      className={`text-base sm:text-lg font-black font-mono w-4 text-center shrink-0 ${
                        t.rank === 1
                          ? 'text-[#e879f9]'
                          : t.rank === 2
                          ? 'text-purple-300'
                          : 'text-neutral-400'
                      }`}
                    >
                      {t.rank}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white truncate group-hover/item:text-[#c084fc] transition-colors">
                        {t.title}
                      </p>
                      <p className="text-[11px] text-neutral-400 truncate">
                        {t.artist}
                      </p>
                    </div>
                  </div>

                  {/* Right: Rank change indicator & Play Button */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[10px] font-mono font-medium ${
                        t.delta.startsWith('+')
                          ? 'text-emerald-400'
                          : t.delta.startsWith('-')
                          ? 'text-rose-400'
                          : 'text-neutral-400'
                      }`}
                    >
                      {t.delta === '0' ? '-' : t.delta}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAndPlayTrack(t);
                      }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        isThisPlaying
                          ? 'bg-[#8A2BE2] text-white'
                          : 'bg-white/10 text-neutral-300 group-hover/item:bg-white/20 hover:text-white'
                      }`}
                    >
                      {isThisPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Action */}
          <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <span className="text-xs text-neutral-400">1위부터 100위까지</span>
            <button
              onClick={onOpenChartModal}
              className="text-xs font-semibold text-[#c084fc] hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
            >
              <span>차트 전체보기</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* CARD 4: [정방형] 커뮤니티 트렌드 - "커뮤니티 Pick" */}
        <div
          onClick={() => onSelectAndPlayTrack(TRACK_COMMUNITY_PICK)}
          className="group relative md:col-span-1 min-h-[200px] sm:min-h-[220px] lg:min-h-0 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer border border-white/10 glass-panel hover:border-purple-500/40 hover:-translate-y-1.5 transition-all duration-300 shadow-lg hover:shadow-[0_15px_30px_rgba(138,43,226,0.2)] flex flex-col justify-between p-5"
        >
          {/* Background image with hover clarity */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={TRACK_COMMUNITY_PICK.coverUrl}
              alt={TRACK_COMMUNITY_PICK.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-70 contrast-110 group-hover:brightness-90 group-hover:scale-110 transition-all duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/95 via-[#121212]/50 to-transparent" />
          </div>

          {/* Top content */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#c084fc] flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" /> 커뮤니티 Pick
            </span>
            <span className="text-[10px] text-purple-200 bg-purple-900/40 border border-purple-500/30 px-2 py-0.5 rounded-full shrink-0">
              인기 급상승
            </span>
          </div>

          {/* Bottom info with tag chips */}
          <div className="relative z-10">
            <h3 className="text-[clamp(1rem,2vw,1.125rem)] font-bold text-white tracking-tight leading-snug group-hover:text-purple-200 transition-colors">
              몽환의 안개 속으로
            </h3>
            <p className="text-xs text-neutral-300 mt-0.5">Velvet Mirage</p>

            {/* Tag chips */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2 border-t border-white/10">
              <span className="px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium bg-white/10 backdrop-blur-md text-purple-200 border border-white/10">
                #슈게이징
              </span>
              <span className="px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium bg-white/10 backdrop-blur-md text-purple-200 border border-white/10">
                #몽환적
              </span>
            </div>
          </div>
        </div>

        {/* CARD 5: [와이드형] 하이파이 오디오 셀렉션 */}
        <div
          onClick={() => onSelectAndPlayTrack(TRACK_DAILY_MIX)}
          className="group relative md:col-span-2 min-h-[195px] sm:min-h-[215px] lg:min-h-0 rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer border border-white/10 glass-panel-accent hover:border-purple-400/50 hover:-translate-y-1.5 transition-all duration-300 shadow-lg p-5 sm:p-6 flex flex-col justify-between gap-3"
        >
          {/* Top */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-[#c084fc] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold text-purple-200 tracking-wider">
                SOUNDWAVE AUDIO LAB
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-mono text-purple-300">24-bit / 96kHz Lossless</span>
          </div>

          {/* Middle Soundwave visual bars */}
          <div className="my-1 flex items-center justify-between gap-1 sm:gap-1.5 h-9 sm:h-10 px-2 bg-black/20 rounded-xl border border-white/5 overflow-hidden">
            {[40, 65, 80, 50, 95, 30, 85, 60, 45, 90, 75, 40, 80, 60, 70, 50, 85, 35, 65, 90].map((h, i) => (
              <span
                key={i}
                className={`flex-1 min-w-[2px] bg-gradient-to-t from-[#8A2BE2] to-[#c084fc] rounded-full transition-all duration-300 group-hover:opacity-100 opacity-60 ${
                  i % 2 === 1 ? 'hidden sm:block' : ''
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          {/* Bottom */}
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <h4 className="text-sm sm:text-base font-bold text-white break-keep">
                초고음질 스튜디오 마스터 사운드트랙
              </h4>
              <p className="text-[11px] sm:text-xs text-neutral-300 mt-0.5 break-keep">
                원음 그대로의 해상력과 악기 정위감을 완벽하게 재현
              </p>
            </div>
            <span className="text-xs font-semibold text-[#c084fc] group-hover:translate-x-1 transition-transform flex items-center gap-1 whitespace-nowrap shrink-0">
              청음하기 &rarr;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
