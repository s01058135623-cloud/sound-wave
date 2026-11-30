import React from 'react';
import { X, Flame, Play, Pause, ArrowUpRight } from 'lucide-react';
import { Track } from '../types/music';
import { CHART_TRACKS } from '../data/mockTracks';

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
}

export const ChartModal: React.FC<ChartModalProps> = ({
  isOpen,
  onClose,
  currentTrack,
  isPlaying,
  onSelectTrack,
}) => {
  if (!isOpen) return null;

  // Extended chart rankings for full modal experience
  const extendedCharts = [
    ...CHART_TRACKS,
    {
      id: 'chart-5',
      rank: 5,
      delta: '+3',
      title: 'City Lights (Acoustic)',
      artist: 'Hansol',
      album: 'Seoul Unplugged',
      duration: 198,
      coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
      genre: 'Acoustic / Folk',
      isHiRes: true,
      bitrate: '24bit · 48kHz FLAC',
    },
    {
      id: 'chart-6',
      rank: 6,
      delta: '0',
      title: 'Deep Ocean Blue',
      artist: 'Waveline',
      album: 'Submerged',
      duration: 215,
      coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
      genre: 'Electronic / Ambient',
      isHiRes: true,
      bitrate: '24bit · 96kHz Master',
    },
    {
      id: 'chart-7',
      rank: 7,
      delta: '+4',
      title: 'Retro Arcade Dream',
      artist: 'Pixel Wave',
      album: '8-Bit Memories',
      duration: 182,
      coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
      genre: 'Chiptune / Synthpop',
      isHiRes: false,
      bitrate: '16bit · 44.1kHz FLAC',
    },
    {
      id: 'chart-8',
      rank: 8,
      delta: '-2',
      title: 'Warm Coffee & You',
      artist: 'Daydream Club',
      album: 'Sunday Morning Coffee',
      duration: 205,
      coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
      genre: 'Lo-Fi Jazz',
      isHiRes: true,
      bitrate: '24bit · 96kHz FLAC',
    },
    {
      id: 'chart-9',
      rank: 9,
      delta: '+1',
      title: 'Electric Silhouette',
      artist: 'Neon Drive',
      album: 'Midnight Tokyo',
      duration: 228,
      coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
      genre: 'Synthwave',
      isHiRes: true,
      bitrate: '24bit · 96kHz Master',
    },
    {
      id: 'chart-10',
      rank: 10,
      delta: 'NEW',
      title: 'Ephemeral Echoes',
      artist: 'Velvet Mirage',
      album: 'Distorted Horizons',
      duration: 265,
      coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
      genre: 'Shoegaze',
      isHiRes: true,
      bitrate: '24bit · 96kHz FLAC',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#171720] border border-white/10 p-6 md:p-8 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#e879f9]">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">실시간 Top 10 차트</h3>
              <p className="text-xs text-neutral-400">매 10분마다 집계되는 국내 실시간 스트리밍 순위</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chart List */}
        <div className="my-4 overflow-y-auto space-y-2 pr-1">
          {extendedCharts.map((item) => {
            const isThisPlaying = currentTrack.id === item.id && isPlaying;
            return (
              <div
                key={item.id}
                onClick={() => onSelectTrack(item)}
                className={`p-3 rounded-2xl flex items-center justify-between gap-4 cursor-pointer transition-all border ${
                  isThisPlaying
                    ? 'bg-[#8A2BE2]/25 border-[#8A2BE2] shadow-md'
                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`text-lg font-black font-mono w-6 text-center ${
                      item.rank === 1
                        ? 'text-[#e879f9]'
                        : item.rank === 2
                        ? 'text-purple-300'
                        : item.rank === 3
                        ? 'text-purple-200'
                        : 'text-neutral-400'
                    }`}
                  >
                    {item.rank}
                  </span>
                  <img
                    src={item.coverUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-xl object-cover bg-neutral-800 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-neutral-400 truncate">
                      {item.artist} · {item.genre}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-mono font-medium ${
                      item.delta.startsWith('+')
                        ? 'text-emerald-400'
                        : item.delta.startsWith('-')
                        ? 'text-rose-400'
                        : item.delta === 'NEW'
                        ? 'text-amber-400 font-bold'
                        : 'text-neutral-500'
                    }`}
                  >
                    {item.delta}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTrack(item);
                    }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isThisPlaying
                        ? 'bg-[#8A2BE2] text-white'
                        : 'bg-white/10 text-neutral-300 hover:bg-[#8A2BE2] hover:text-white'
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

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-neutral-400 font-mono">기준: 2026.11 실시간 스트리밍</span>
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
