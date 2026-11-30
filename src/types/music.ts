export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverUrl: string;
  genre: string;
  isHiRes?: boolean;
  bitrate?: string;
  tags?: string[];
  description?: string;
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTrack: Track;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  isRepeat: boolean;
}

export interface HistoryEntry {
  track: Track;
  lastPlayedAt: number;
  playCount: number;
}

