import React, { useState } from 'react';
import { X, Compass, Play, Pause, Flame, Headphones, Sparkles, ChevronRight, Music } from 'lucide-react';
import { Track } from '../types/music';
import { GENRE_CATEGORIES, GenreCategory } from '../data/mockTracks';

interface ExploreGenreModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
}

export const ExploreGenreModal: React.FC<ExploreGenreModalProps> = ({
  isOpen,
  onClose,
  currentTrack,
  isPlaying,
  onSelectTrack,
}) => {
  // Currently selected genre (defaults to the first one: Lo-Fi)
  const [selectedGenreId, setSelectedGenreId] = useState<string>(GENRE_CATEGORIES[0].id);

  if (!isOpen) return null;

  const currentGenre = GENRE_CATEGORIES.find((g) => g.id === selectedGenreId) || GENRE_CATEGORIES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#16161e] border border-white/10 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-white/10 bg-[#16161e]/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc] shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-white">장르 둘러보기 & 인기 차트</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#8A2BE2] text-white">
                  EXPLORE
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">
                장르를 선택하면 해당 장르의 실시간 인기 차트가 즉시 표시됩니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* 1. Genre Selection Grid */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#c084fc]" />
                음악 장르 선택 (총 {GENRE_CATEGORIES.length}개)
              </span>
              <span className="text-[11px] text-neutral-400">카드를 눌러 장르를 변경해보세요</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {GENRE_CATEGORIES.map((genre) => {
                const isSelected = genre.id === selectedGenreId;
                return (
                  <button
                    key={genre.id}
                    onClick={() => setSelectedGenreId(genre.id)}
                    className={`relative rounded-2xl p-3 text-left transition-all duration-200 overflow-hidden group flex flex-col justify-between min-h-[96px] border ${
                      isSelected
                        ? 'border-[#8A2BE2] ring-2 ring-[#8A2BE2]/60 bg-gradient-to-br from-[#8A2BE2]/30 to-[#1e1433] shadow-[0_0_20px_rgba(138,43,226,0.35)] scale-[1.02]'
                        : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    {/* Background thumbnail preview */}
                    <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-40 transition-opacity">
                      <img
                        src={genre.coverUrl}
                        alt={genre.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16161e] via-[#16161e]/70 to-transparent z-0" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: genre.color }}
                      />
                      <span className="text-[10px] font-mono text-neutral-400">
                        {genre.trackCount}
                      </span>
                    </div>

                    <div className="relative z-10 mt-2">
                      <h4
                        className={`text-xs font-bold leading-tight ${
                          isSelected ? 'text-white font-extrabold' : 'text-neutral-200 group-hover:text-white'
                        }`}
                      >
                        {genre.nameKo}
                      </h4>
                      <p className="text-[10px] text-neutral-400 truncate mt-0.5">
                        {genre.name.split('&')[0]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Selected Genre Banner & Popular Chart */}
          <div className="rounded-3xl border border-white/10 overflow-hidden bg-gradient-to-b from-white/[0.04] to-black/40 p-5 md:p-6 shadow-inner">
            {/* Genre Header Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-white/15 shrink-0 shadow-md">
                  <img
                    src={currentGenre.coverUrl}
                    alt={currentGenre.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      {currentGenre.nameKo}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 text-purple-200 border border-white/10">
                      {currentGenre.name}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-neutral-300 mt-1">
                    {currentGenre.tagline}
                  </p>
                </div>
              </div>

              {/* Genre stats */}
              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <div className="px-3 py-1.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-right">
                  <span className="text-[10px] text-purple-300 block">실시간 인기 차트</span>
                  <span className="text-xs font-bold text-white flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#e879f9]" />
                    Top 4 선정
                  </span>
                </div>
              </div>
            </div>

            {/* Popular Tracks in Selected Genre */}
            <div className="mt-5 space-y-2.5">
              {currentGenre.popularTracks.map((track) => {
                const isThisPlaying = currentTrack.id === track.id && isPlaying;
                return (
                  <div
                    key={track.id}
                    onClick={() => onSelectTrack(track)}
                    className={`group p-3 md:p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 md:gap-4 ${
                      isThisPlaying
                        ? 'bg-[#8A2BE2]/25 border-[#8A2BE2] shadow-[0_0_15px_rgba(138,43,226,0.3)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15'
                    }`}
                  >
                    {/* Left: Rank, Cover, and Details */}
                    <div className="flex items-center gap-3 md:gap-4 min-w-0">
                      {/* Rank Number */}
                      <span
                        className={`text-xl font-black font-mono w-6 text-center ${
                          track.rank === 1
                            ? 'text-[#e879f9]'
                            : track.rank === 2
                            ? 'text-purple-300'
                            : 'text-neutral-400'
                        }`}
                      >
                        {track.rank}
                      </span>

                      {/* Cover Artwork */}
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-neutral-800 shrink-0 border border-white/10">
                        <img
                          src={track.coverUrl}
                          alt={track.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        {isThisPlaying && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#c084fc] animate-ping" />
                          </div>
                        )}
                      </div>

                      {/* Title & Artist & Listeners */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p
                            className={`text-sm font-bold truncate ${
                              isThisPlaying ? 'text-[#c084fc]' : 'text-white group-hover:text-purple-200'
                            }`}
                          >
                            {track.title}
                          </p>
                          {track.isHiRes && (
                            <span className="hidden sm:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-900/40 text-purple-200 border border-purple-500/30">
                              Hi-Res
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-400 truncate mt-0.5">
                          {track.artist} · {track.album}
                        </p>
                      </div>
                    </div>

                    {/* Right: Listeners count, Delta, and Play Button */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right hidden sm:block">
                        <span className="text-[11px] font-mono text-neutral-300 block">
                          {track.listeners} 청취
                        </span>
                        <span
                          className={`text-[10px] font-mono font-bold ${
                            track.delta.startsWith('+')
                              ? 'text-emerald-400'
                              : track.delta.startsWith('-')
                              ? 'text-rose-400'
                              : track.delta === 'NEW'
                              ? 'text-amber-400'
                              : 'text-neutral-500'
                          }`}
                        >
                          {track.delta === '0' ? '-' : track.delta}
                        </span>
                      </div>

                      {/* Play Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTrack(track);
                        }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                          isThisPlaying
                            ? 'bg-[#8A2BE2] text-white shadow-[0_0_15px_rgba(138,43,226,0.5)] scale-105'
                            : 'bg-white/10 text-neutral-200 group-hover:bg-[#8A2BE2] group-hover:text-white'
                        }`}
                      >
                        {isThisPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 border-t border-white/10 bg-[#16161e] flex items-center justify-between">
          <span className="text-xs text-neutral-400 flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5 text-[#c084fc]" />
            원하는 트랙을 클릭하면 즉시 고음질로 재생됩니다
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
