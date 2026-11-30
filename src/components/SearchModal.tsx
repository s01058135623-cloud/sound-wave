import React, { useState } from 'react';
import { X, Search, Play, Disc3 } from 'lucide-react';
import { Track } from '../types/music';
import { ALL_TRACKS } from '../data/mockTracks';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTrack: (track: Track) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectTrack,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredTracks = ALL_TRACKS.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase()) ||
    t.artist.toLowerCase().includes(query.toLowerCase()) ||
    t.genre.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#181820] border border-white/10 p-6 shadow-2xl">
        {/* Search Input */}
        <div className="relative flex items-center gap-3 pb-4 border-b border-white/10">
          <Search className="w-5 h-5 text-neutral-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="곡 제목, 아티스트, 장르를 검색해보세요..."
            className="w-full bg-transparent text-white placeholder-neutral-500 text-sm md:text-base outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="mt-4 max-h-96 overflow-y-auto space-y-2">
          {filteredTracks.length === 0 ? (
            <div className="text-center py-10 text-neutral-500 text-sm">
              검색 결과가 없습니다.
            </div>
          ) : (
            filteredTracks.map((t) => (
              <div
                key={t.id}
                onClick={() => {
                  onSelectTrack(t);
                  onClose();
                }}
                className="group p-3 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-between cursor-pointer transition-all border border-transparent hover:border-purple-500/30"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={t.coverUrl}
                    alt={t.title}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-lg object-cover bg-neutral-800"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white group-hover:text-[#c084fc] transition-colors truncate">
                      {t.title}
                    </p>
                    <p className="text-xs text-neutral-400 truncate">
                      {t.artist} · {t.genre}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {t.isHiRes && (
                    <span className="text-[10px] font-mono text-purple-300 bg-purple-900/30 px-2 py-0.5 rounded border border-purple-500/30">
                      Hi-Res
                    </span>
                  )}
                  <button className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#8A2BE2] text-white flex items-center justify-center transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
