import React, { useState } from 'react';
import {
  Compass,
  Flame,
  Headphones,
  Heart,
  Music,
  Music2,
  Pause,
  Play,
  Radio,
  Sliders,
  Check,
  Disc3,
  Clock,
  Search,
  X,
  ArrowRight,
  History,
  Trash2
} from 'lucide-react';
import { Track, HistoryEntry } from '../types/music';
import {
  ALL_TRACKS,
  EXTENDED_CHART_TRACKS,
  GENRE_CATEGORIES,
  RADIO_STATIONS,
} from '../data/mockTracks';

interface TrackRowProps {
  track: Track;
  rank?: number;
  delta?: string;
  listeners?: string;
  isPlaying: boolean;
  isCurrent: boolean;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}

const formatDuration = (secs: number) => {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const TrackRow: React.FC<TrackRowProps> = ({
  track,
  rank,
  delta,
  listeners,
  isPlaying,
  isCurrent,
  isFavorite,
  onSelect,
  onToggleFavorite,
}) => {
  const isThisPlaying = isCurrent && isPlaying;

  return (
    <div
      onClick={onSelect}
      className={`group p-2.5 sm:p-3.5 md:p-4 rounded-xl sm:rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 sm:gap-3 md:gap-4 ${
        isThisPlaying
          ? 'bg-[#8A2BE2]/25 border-[#8A2BE2] shadow-[0_0_20px_rgba(138,43,226,0.25)]'
          : 'bg-white/[0.04] border-white/5 hover:bg-white/[0.08] hover:border-white/15'
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0 flex-1">
        {rank !== undefined && (
          <span
            className={`text-sm sm:text-lg md:text-xl font-black font-mono tabular-nums w-5 sm:w-6 text-center shrink-0 ${
              rank === 1
                ? 'text-[#e879f9]'
                : rank === 2
                ? 'text-purple-300'
                : rank === 3
                ? 'text-purple-200'
                : 'text-neutral-400'
            }`}
          >
            {rank}
          </span>
        )}

        <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl overflow-hidden bg-neutral-800 shrink-0 border border-white/10">
          <img
            src={track.coverUrl}
            alt={track.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {isThisPlaying && (
            <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#c084fc] animate-ping" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <p
              className={`text-xs sm:text-sm font-bold truncate ${
                isThisPlaying ? 'text-[#c084fc]' : 'text-white group-hover:text-purple-200'
              }`}
            >
              {track.title}
            </p>
            {track.isHiRes && (
              <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-900/40 text-purple-200 border border-purple-500/30 shrink-0">
                Hi-Res
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-neutral-400 truncate mt-0.5">
            {track.artist} · {track.album}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 shrink-0">
        {(listeners || delta) && (
          <div className="text-right hidden sm:block">
            {listeners && (
              <span className="text-[11px] font-mono tabular-nums text-neutral-300 block">
                {listeners} 청취
              </span>
            )}
            {delta && (
              <span
                className={`text-[10px] font-mono font-bold ${
                  delta.startsWith('+')
                    ? 'text-emerald-400'
                    : delta.startsWith('-')
                    ? 'text-rose-400'
                    : delta === 'NEW'
                    ? 'text-amber-400'
                    : 'text-neutral-500'
                }`}
              >
                {delta === '0' ? '-' : delta}
              </span>
            )}
          </div>
        )}

        <span className="hidden md:inline-block text-xs font-mono tabular-nums text-neutral-400 w-11 text-right">
          {formatDuration(track.duration)}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          title={isFavorite ? '좋아요 취소' : '좋아요'}
          className={`p-1.5 sm:p-2 rounded-full transition-colors ${
            isFavorite
              ? 'text-rose-500 hover:text-rose-400'
              : 'text-neutral-500 hover:text-neutral-200 hover:bg-white/5'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          aria-label={isThisPlaying ? '일시 정지' : '재생'}
          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all ${
            isThisPlaying
              ? 'bg-[#8A2BE2] text-white shadow-[0_0_15px_rgba(138,43,226,0.5)] scale-105'
              : 'bg-white/10 text-neutral-200 group-hover:bg-[#8A2BE2] group-hover:text-white'
          }`}
        >
          {isThisPlaying ? (
            <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
};

/* 1. EXPLORE GENRES VIEW */
interface ExploreViewProps {
  currentTrack: Track;
  isPlaying: boolean;
  favorites: Set<string>;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  currentTrack,
  isPlaying,
  favorites,
  onSelectTrack,
  onToggleFavorite,
}) => {
  const [selectedGenreId, setSelectedGenreId] = useState<string>(GENRE_CATEGORIES[0].id);
  const currentGenre = GENRE_CATEGORIES.find((g) => g.id === selectedGenreId) || GENRE_CATEGORIES[0];

  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc] shrink-0">
            <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
              Explore Genres
            </span>
            <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5 break-keep">
              장르 둘러보기 & 인기 차트
            </h1>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 break-keep">
          원하는 음악 장르를 선택하면 해당 장르의 실시간 인기 차트가 펼쳐집니다.
        </p>
      </div>

      {/* Genre Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] sm:text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 text-[#c084fc]" />
            음악 장르 선택 (총 {GENRE_CATEGORIES.length}개)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
          {GENRE_CATEGORIES.map((genre) => {
            const isSelected = genre.id === selectedGenreId;
            return (
              <button
                key={genre.id}
                onClick={() => setSelectedGenreId(genre.id)}
                className={`relative rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left transition-all duration-200 overflow-hidden group flex flex-col justify-between min-h-[100px] sm:min-h-[116px] border ${
                  isSelected
                    ? 'border-[#8A2BE2] ring-2 ring-[#8A2BE2]/60 bg-gradient-to-br from-[#8A2BE2]/30 to-[#1e1433] shadow-[0_0_24px_rgba(138,43,226,0.35)] scale-[1.02]'
                    : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-40 transition-opacity">
                  <img
                    src={genre.coverUrl}
                    alt={genre.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#16161e] via-[#16161e]/70 to-transparent z-0" />

                <div className="relative z-10 flex items-center justify-between gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: genre.color }}
                  />
                  <span className="text-[10px] sm:text-[11px] font-mono tabular-nums text-neutral-300">
                    {genre.trackCount}
                  </span>
                </div>

                <div className="relative z-10 mt-3 min-w-0">
                  <h2
                    className={`text-xs sm:text-sm font-bold leading-snug break-keep ${
                      isSelected ? 'text-white' : 'text-neutral-200 group-hover:text-white'
                    }`}
                  >
                    {genre.nameKo}
                  </h2>
                  <p className="text-[10px] sm:text-[11px] text-neutral-400 truncate mt-0.5">
                    {genre.name.split('&')[0]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Genre Popular Chart */}
      <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-4 sm:p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-white/10">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 shrink-0 shadow-md">
              <img
                src={currentGenre.coverUrl}
                alt={currentGenre.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <h2 className="text-[clamp(1.125rem,2.8vw,1.5rem)] font-black text-white">
                  {currentGenre.nameKo}
                </h2>
                <span className="text-[11px] sm:text-xs font-medium text-purple-300">
                  {currentGenre.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 break-keep">
                {currentGenre.tagline}
              </p>
            </div>
          </div>

          <div className="px-3 sm:px-3.5 py-2 rounded-xl bg-purple-950/40 border border-purple-500/30 self-start sm:self-auto shrink-0">
            <span className="text-[10px] sm:text-[11px] text-purple-300 block">실시간 인기 차트</span>
            <span className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
              <Flame className="w-3.5 h-3.5 text-[#e879f9]" />
              인기 Top 4 선정
            </span>
          </div>
        </div>

        <div className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3">
          {currentGenre.popularTracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              rank={track.rank}
              delta={track.delta}
              listeners={track.listeners}
              isCurrent={currentTrack.id === track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.has(track.id)}
              onSelect={() => onSelectTrack(track)}
              onToggleFavorite={() => onToggleFavorite(track.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* 2. CHARTS VIEW */
interface ChartsViewProps {
  currentTrack: Track;
  isPlaying: boolean;
  favorites: Set<string>;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export const ChartsView: React.FC<ChartsViewProps> = ({
  currentTrack,
  isPlaying,
  favorites,
  onSelectTrack,
  onToggleFavorite,
}) => {
  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#e879f9] shrink-0">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
              Real-Time Top 10
            </span>
            <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5">
              실시간 인기 차트
            </h1>
          </div>
        </div>
        <span className="text-[11px] sm:text-xs font-mono text-neutral-400">
          기준: 2026.11 실시간 스트리밍 · 매 10분 갱신
        </span>
      </div>

      <div className="rounded-2xl sm:rounded-3xl border border-purple-500/25 bg-gradient-to-b from-[#8A2BE2]/15 via-[#181426]/60 to-[#121212] p-4 sm:p-6 md:p-8 space-y-2.5 sm:space-y-3">
        {EXTENDED_CHART_TRACKS.map((item) => (
          <TrackRow
            key={item.id}
            track={item}
            rank={item.rank}
            delta={item.delta}
            isCurrent={currentTrack.id === item.id}
            isPlaying={isPlaying}
            isFavorite={favorites.has(item.id)}
            onSelect={() => onSelectTrack(item)}
            onToggleFavorite={() => onToggleFavorite(item.id)}
          />
        ))}
      </div>
    </section>
  );
};

/* 3. LIBRARY VIEW */
interface LibraryViewProps {
  currentTrack: Track;
  isPlaying: boolean;
  favorites: Set<string>;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  currentTrack,
  isPlaying,
  favorites,
  onSelectTrack,
  onToggleFavorite,
}) => {
  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc] shrink-0">
            <Music2 className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
              My Library & Queue
            </span>
            <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5">
              내 보관함 & 재생 대기열
            </h1>
          </div>
        </div>
        <span className="text-[11px] sm:text-xs font-mono text-neutral-400">
          총 {ALL_TRACKS.length}곡 저장됨
        </span>
      </div>

      <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-4 sm:p-6 md:p-8 space-y-2.5 sm:space-y-3">
        {ALL_TRACKS.map((track) => (
          <TrackRow
            key={track.id}
            track={track}
            isCurrent={currentTrack.id === track.id}
            isPlaying={isPlaying}
            isFavorite={favorites.has(track.id)}
            onSelect={() => onSelectTrack(track)}
            onToggleFavorite={() => onToggleFavorite(track.id)}
          />
        ))}
      </div>
    </section>
  );
};

/* 4. RADIO & STATIONS VIEW */
interface RadioViewProps {
  currentTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
}

export const RadioView: React.FC<RadioViewProps> = ({
  currentTrack,
  isPlaying,
  onSelectTrack,
}) => {
  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc] shrink-0">
            <Radio className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
              Live Curated Stations
            </span>
            <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5">
              스테이션 & 라이브 라디오
            </h1>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 break-keep">
          24시간 끊김 없이 흐르는 테마별 무손실 오디오 채널
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {RADIO_STATIONS.map((station) => {
          const isThisPlaying = currentTrack.id === station.track.id && isPlaying;
          return (
            <div
              key={station.id}
              onClick={() => onSelectTrack(station.track)}
              className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer p-5 sm:p-6 flex flex-col justify-between min-h-[190px] sm:min-h-[220px] ${
                isThisPlaying
                  ? 'border-[#8A2BE2] bg-gradient-to-br from-[#8A2BE2]/25 to-[#161224] shadow-[0_10px_35px_rgba(138,43,226,0.3)]'
                  : 'border-white/10 glass-panel hover:border-purple-500/40 hover:-translate-y-1'
              }`}
            >
              <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-35 transition-opacity">
                <img
                  src={station.track.coverUrl}
                  alt={station.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/75 to-transparent" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[#c084fc]">
                  <Disc3 className={`w-4 h-4 shrink-0 ${isThisPlaying ? 'animate-spin' : ''}`} />
                  <span>{station.frequency}</span>
                </div>
                <span className="text-[11px] sm:text-xs text-neutral-300">{station.listeners}</span>
              </div>

              <div className="relative z-10 mt-6 sm:mt-8 flex items-end justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <span className="text-[11px] sm:text-xs text-purple-300 font-medium">{station.mood}</span>
                  <h2 className="text-[clamp(1.0625rem,2.4vw,1.25rem)] font-bold text-white mt-1 break-keep">{station.name}</h2>
                  <p className="text-[11px] sm:text-xs text-neutral-300 mt-1 break-keep">{station.subtitle}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTrack(station.track);
                  }}
                  aria-label={isThisPlaying ? '스테이션 일시 정지' : '스테이션 재생'}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#8A2BE2] hover:bg-[#9B42EC] text-white flex items-center justify-center shadow-[0_6px_24px_rgba(138,43,226,0.55)] shrink-0 transition-transform group-hover:scale-105"
                >
                  {isThisPlaying ? (
                    <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* 5. FAVORITES VIEW */
interface FavoritesViewProps {
  allKnownTracks: Track[];
  currentTrack: Track;
  isPlaying: boolean;
  favorites: Set<string>;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  allKnownTracks,
  currentTrack,
  isPlaying,
  favorites,
  onSelectTrack,
  onToggleFavorite,
}) => {
  const favoriteTracks = allKnownTracks.filter((track) => favorites.has(track.id));

  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center text-rose-400 shrink-0">
            <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-rose-500" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-semibold text-rose-300 tracking-wider uppercase">
              Liked Tracks
            </span>
            <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5">
              좋아요한 음악
            </h1>
          </div>
        </div>
        <span className="text-[11px] sm:text-xs font-mono text-neutral-400">
          총 {favoriteTracks.length}곡
        </span>
      </div>

      {favoriteTracks.length === 0 ? (
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-8 sm:p-12 text-center">
          <Headphones className="w-9 h-9 sm:w-10 sm:h-10 text-neutral-500 mx-auto mb-3" />
          <h2 className="text-base sm:text-lg font-bold text-white">아직 좋아요한 음악이 없습니다</h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 break-keep">
            마음에 드는 트랙의 하트 버튼을 눌러 나만의 컬렉션을 만들어보세요.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-4 sm:p-6 md:p-8 space-y-2.5 sm:space-y-3">
          {favoriteTracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              isCurrent={currentTrack.id === track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.has(track.id)}
              onSelect={() => onSelectTrack(track)}
              onToggleFavorite={() => onToggleFavorite(track.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

/* 6. AUDIO SETTINGS VIEW (when sidebar settings icon is clicked) */
interface AudioSettingsViewProps {
  selectedQuality: string;
  onSelectQuality: (quality: string) => void;
  selectedPreset: string;
  onSelectPreset: (preset: string) => void;
  spatialAudio: boolean;
  onToggleSpatialAudio: () => void;
}

export const AudioSettingsView: React.FC<AudioSettingsViewProps> = ({
  selectedQuality,
  onSelectQuality,
  selectedPreset,
  onSelectPreset,
  spatialAudio,
  onToggleSpatialAudio,
}) => {
  const qualities = [
    { id: 'standard', name: '일반 음질', detail: 'AAC 128 kbps (데이터 절약)' },
    { id: 'high', name: '고음질', detail: 'MP3 320 kbps (균형 잡힌 사운드)' },
    {
      id: 'lossless',
      name: '무손실 스튜디오 마스터 (권장)',
      detail: 'FLAC 24-bit / 96kHz (스튜디오 원음)',
      badge: 'Master',
    },
  ];

  const eqPresets = [
    'SoundWave Signature',
    'Deep Bass Boost',
    'Lo-Fi Warm Tape',
    'Crisp Vocal & Acoustic',
    'Flat Reference',
  ];

  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc] shrink-0">
          <Sliders className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div className="min-w-0">
          <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
            Audio Engine & EQ
          </span>
          <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5">
            오디오 설정 & 이퀄라이저
          </h1>
        </div>
      </div>

      <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 max-w-3xl">
        <div>
          <h2 className="text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-3">
            스트리밍 오디오 음질
          </h2>
          <div className="space-y-2.5">
            {qualities.map((q) => {
              const isSelected = selectedQuality === q.id;
              return (
                <button
                  key={q.id}
                  onClick={() => onSelectQuality(q.id)}
                  className={`w-full p-3.5 sm:p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#8A2BE2]/20 border-[#8A2BE2] shadow-[0_0_15px_rgba(138,43,226,0.25)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs sm:text-sm font-semibold ${isSelected ? 'text-white' : 'text-neutral-300'}`}>
                        {q.name}
                      </span>
                      {q.badge && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#8A2BE2] text-white shrink-0">
                          {q.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5">{q.detail}</p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#c084fc] shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-3">
            이퀄라이저 프리셋
          </h2>
          <div className="flex flex-wrap gap-2">
            {eqPresets.map((preset) => {
              const isSelected = selectedPreset === preset;
              return (
                <button
                  key={preset}
                  onClick={() => onSelectPreset(preset)}
                  className={`px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs font-medium rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-[#8A2BE2] text-white border-[#8A2BE2] shadow-sm'
                      : 'bg-white/5 border-white/10 text-neutral-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-5 sm:pt-6 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-white">Dolby Atmos 공간 음향</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                PRO
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-neutral-400 mt-1 break-keep">
              360도 몰입형 가상 서라운드 음향 효과 적용
            </p>
          </div>
          <button
            onClick={onToggleSpatialAudio}
            aria-label="Dolby Atmos 공간 음향 전환"
            className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${
              spatialAudio ? 'bg-[#8A2BE2]' : 'bg-neutral-700'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                spatialAudio ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
};

/* 7. SEARCH VIEW (clean search bar only, no charts or extra lists) */
interface SearchViewProps {
  allKnownTracks: Track[];
  currentTrack: Track;
  isPlaying: boolean;
  favorites: Set<string>;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  allKnownTracks,
  currentTrack,
  isPlaying,
  favorites,
  onSelectTrack,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const trimmed = query.trim().toLowerCase();

  const results = trimmed
    ? allKnownTracks.filter(
        (t) =>
          t.title.toLowerCase().includes(trimmed) ||
          t.artist.toLowerCase().includes(trimmed) ||
          t.album.toLowerCase().includes(trimmed) ||
          t.genre.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <section className="w-full min-h-[60vh] flex flex-col items-center pt-6 sm:pt-10 md:pt-16 pb-12 select-none">
      {/* Clean Search Bar Container */}
      <div className="w-full max-w-2xl">
        <div className="relative flex items-center gap-2.5 sm:gap-3.5 px-3.5 sm:px-5 py-3 sm:py-4 rounded-2xl bg-white/[0.06] border border-white/15 focus-within:border-[#8A2BE2] focus-within:ring-2 focus-within:ring-[#8A2BE2]/40 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#c084fc] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="곡 제목, 아티스트, 앨범, 장르 검색..."
            aria-label="음악 검색"
            className="w-full min-w-0 bg-transparent text-white placeholder-neutral-500 text-sm sm:text-base outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="검색어 지우기"
              className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Show results ONLY when user enters a search query */}
        {trimmed.length > 0 && (
          <div className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3">
            {results.length === 0 ? (
              <div className="rounded-2xl border border-white/10 glass-panel p-8 sm:p-10 text-center text-xs sm:text-sm text-neutral-400">
                "{query}"에 대한 검색 결과가 없습니다.
              </div>
            ) : (
              results.map((track) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  isCurrent={currentTrack.id === track.id}
                  isPlaying={isPlaying}
                  isFavorite={favorites.has(track.id)}
                  onSelect={() => onSelectTrack(track)}
                  onToggleFavorite={() => onToggleFavorite(track.id)}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

/* 8. HOME WELCOME VIEW (dedicated centered welcome screen with Start App CTA) */
interface HomeWelcomeViewProps {
  onStartApp: () => void;
}

export const HomeWelcomeView: React.FC<HomeWelcomeViewProps> = ({ onStartApp }) => {
  return (
    <section className="relative w-full min-h-[calc(100vh-180px)] sm:min-h-[calc(100vh-200px)] flex flex-col items-center justify-center text-center px-2 sm:px-4 py-8 sm:py-12 select-none overflow-hidden">
      {/* Ambient Violet Glow matching SoundWave atmosphere */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[460px] h-[300px] sm:h-[460px] rounded-full bg-[#8A2BE2]/15 blur-[100px] sm:blur-[120px]" />

      {/* Centered Welcome Content */}
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        {/* Minimalist SoundWave Mark */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-[#8A2BE2] to-[#c084fc] flex items-center justify-center shadow-[0_0_30px_rgba(138,43,226,0.45)] mb-5 sm:mb-7">
          <div className="flex items-end gap-1.5 h-5 sm:h-6">
            <span className="w-1.5 bg-white rounded-full h-3 sm:h-3.5" />
            <span className="w-1.5 bg-white rounded-full h-5 sm:h-6" />
            <span className="w-1.5 bg-white rounded-full h-2 sm:h-2.5" />
            <span className="w-1.5 bg-white rounded-full h-4 sm:h-5" />
          </div>
        </div>

        <p className="text-[11px] sm:text-xs md:text-sm font-semibold text-[#c084fc] tracking-widest uppercase mb-2.5 sm:mb-3">
          Immersive &amp; You · SoundWave
        </p>

        <h1 className="text-[clamp(1.5rem,4.8vw,3rem)] font-extrabold text-white tracking-tight leading-tight text-balance break-keep">
          당신만의 깊은 울림이 시작되는 곳,
          <br />
          <span className="bg-gradient-to-r from-white via-purple-100 to-[#c084fc] bg-clip-text text-transparent">
            SoundWave와 함께하세요
          </span>
        </h1>

        <p className="mt-4 sm:mt-5 text-[clamp(0.8125rem,1.7vw,1rem)] text-neutral-300 leading-relaxed max-w-lg break-keep">
          취향에 맞춘 섬세한 큐레이션과 24-bit 무손실 스튜디오 사운드로
          오직 나만을 위한 몰입의 시간을 지금 만나보실 수 있습니다.
        </p>

        {/* Start App CTA Button */}
        <button
          type="button"
          onClick={onStartApp}
          className="mt-7 sm:mt-9 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl bg-gradient-to-r from-[#8A2BE2] to-[#9933f0] hover:from-[#943beb] hover:to-[#a855f7] text-white font-bold text-sm md:text-base shadow-[0_10px_35px_rgba(138,43,226,0.55)] hover:shadow-[0_15px_45px_rgba(138,43,226,0.75)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
        >
          <span>앱 시작하기</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </section>
  );
};

/* 9. LISTENING HISTORY VIEW (saves and displays every played song) */
interface HistoryViewProps {
  history: HistoryEntry[];
  currentTrack: Track;
  isPlaying: boolean;
  favorites: Set<string>;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (trackId: string) => void;
  onClearHistory: () => void;
}

const formatPlayedTime = (timestamp: number) => {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return '방금 전';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}분 전`;
  const date = new Date(timestamp);
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
};

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  currentTrack,
  isPlaying,
  favorites,
  onSelectTrack,
  onToggleFavorite,
  onClearHistory,
}) => {
  return (
    <section className="w-full space-y-6 sm:space-y-8 pb-8 select-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc] shrink-0">
            <History className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-wider uppercase">
              Listening History
            </span>
            <h1 className="text-[clamp(1.25rem,3.4vw,1.875rem)] font-black text-white tracking-tight mt-0.5">
              내가 들었던 노래
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[11px] sm:text-xs font-mono text-neutral-400">
            총 {history.length}곡 저장됨
          </span>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] sm:text-xs font-medium text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>기록 비우기</span>
            </button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-8 sm:p-12 text-center">
          <History className="w-9 h-9 sm:w-10 sm:h-10 text-neutral-500 mx-auto mb-3" />
          <h2 className="text-base sm:text-lg font-bold text-white">아직 감상한 노래 기록이 없습니다</h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 break-keep">
            재생 버튼을 눌러 음악을 감상하면 이곳에 내가 들었던 노래들이 자동으로 저장됩니다.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-4 sm:p-6 md:p-8 space-y-2.5 sm:space-y-3">
          {history.map((entry, idx) => (
            <TrackRow
              key={`${entry.track.id}-${entry.lastPlayedAt}`}
              track={entry.track}
              rank={idx + 1}
              listeners={`${formatPlayedTime(entry.lastPlayedAt)} · ${entry.playCount}회`}
              isCurrent={currentTrack.id === entry.track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.has(entry.track.id)}
              onSelect={() => onSelectTrack(entry.track)}
              onToggleFavorite={() => onToggleFavorite(entry.track.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
};



