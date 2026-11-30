import { Track } from '../types/music';

export const TRACK_HERO: Track = {
  id: 'track-hero',
  title: 'Focus & Deep Work Mix',
  artist: 'SoundWave Curators',
  album: 'Deep Concentration Vol. 4',
  duration: 218, // 3:38
  coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
  genre: 'Ambient / Lo-Fi',
  isHiRes: true,
  bitrate: '24bit · 96kHz FLAC',
  tags: ['집중', '몰입', '딥워크', 'Ambient'],
  description: '14곡 수록 · 52분 재생 · 따뜻한 아날로그 신디사이저와 엠비언트 텍스처'
};

export const TRACK_DAILY_MIX: Track = {
  id: 'track-daily-mix',
  title: '비 오는 화요일 퇴근길',
  artist: 'Seoul Lo-Fi Collective',
  album: 'Raindrops on Concrete',
  duration: 194, // 3:14
  coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
  genre: 'Lo-Fi & Chill Vibes',
  isHiRes: true,
  bitrate: '24bit · 48kHz FLAC',
  tags: ['비오는날', '퇴근길', 'Chill', 'Lo-Fi'],
  description: '창문에 맺힌 빗방울과 은은한 카페 네온사인을 닮은 감성 비트'
};

export const TRACK_RELEASE_RADAR: Track = {
  id: 'track-radar',
  title: 'Midnight Tape (EP Title)',
  artist: 'Sora & The Echoes',
  album: 'Midnight Tape [EP]',
  duration: 232, // 3:52
  coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
  genre: 'Neo-Soul / Indie',
  isHiRes: true,
  bitrate: '24bit · 96kHz Master',
  tags: ['신보', '인디소울', '팔로우아티스트'],
  description: '아날로그 릴테이프로 녹음된 빈티지 웜스톤의 따뜻한 보컬'
};

export const TRACK_COMMUNITY_PICK: Track = {
  id: 'track-community',
  title: '몽환의 안개 속으로',
  artist: 'Velvet Mirage',
  album: 'Distorted Horizons',
  duration: 265, // 4:25
  coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
  genre: 'Shoegaze / Dream Pop',
  isHiRes: true,
  bitrate: '24bit · 96kHz FLAC',
  tags: ['슈게이징', '몽환적', '기타퍼즈', '커뮤니티Pick'],
  description: '공간계 이펙터와 리버브 페달이 빚어낸 몽환적인 음향의 파도'
};

export const CHART_TRACKS: (Track & { rank: number; delta: string; isHot?: boolean })[] = [
  {
    id: 'chart-1',
    rank: 1,
    delta: '0',
    isHot: true,
    title: 'Neon Horizon',
    artist: 'Luna Gray',
    album: 'Cybernetic Nightfall',
    duration: 204,
    coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
    genre: 'Synthwave / Pop',
    isHiRes: true,
    bitrate: '24bit · 96kHz Master',
  },
  {
    id: 'chart-2',
    rank: 2,
    delta: '+2',
    title: 'Midnight Velvet',
    artist: 'KAIROS',
    album: 'After 2AM Chronicles',
    duration: 218,
    coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
    genre: 'R&B / Soul',
    isHiRes: true,
    bitrate: '24bit · 96kHz Master',
  },
  {
    id: 'chart-3',
    rank: 3,
    delta: '+1',
    title: 'Starlight Reverie',
    artist: 'Minseo (민서)',
    album: 'Constellation Dreams',
    duration: 185,
    coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
    genre: 'Indie Pop',
    isHiRes: true,
    bitrate: '24bit · 48kHz FLAC',
  },
  {
    id: 'chart-4',
    rank: 4,
    delta: '-1',
    title: 'After Hours Groove',
    artist: 'DJ Soulscape',
    album: 'Seoul Beat Session 2026',
    duration: 240,
    coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
    genre: 'Nu-Jazz / Funk',
    isHiRes: false,
    bitrate: '16bit · 44.1kHz FLAC',
  }
];

export const ALL_TRACKS: Track[] = [
  TRACK_HERO,
  TRACK_DAILY_MIX,
  TRACK_RELEASE_RADAR,
  TRACK_COMMUNITY_PICK,
  ...CHART_TRACKS,
];

export const EXTENDED_CHART_TRACKS: (Track & { rank: number; delta: string; isHot?: boolean })[] = [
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

export interface RadioStation {
  id: string;
  name: string;
  subtitle: string;
  frequency: string;
  listeners: string;
  mood: string;
  track: Track;
}

export const RADIO_STATIONS: RadioStation[] = [
  {
    id: 'station-1',
    name: 'Seoul 24/7 Lo-Fi & Rain',
    subtitle: '비 오는 밤과 새벽 작업실에 어울리는 로파이 스트림',
    frequency: '98.4 MHz',
    listeners: '3,420명 청취 중',
    mood: '집중 · 휴식',
    track: TRACK_DAILY_MIX,
  },
  {
    id: 'station-2',
    name: 'Deep Focus Analog Lab',
    subtitle: '아날로그 신디사이저 기반 딥워크 전용 사운드스케이프',
    frequency: '101.2 MHz',
    listeners: '2,890명 청취 중',
    mood: '몰입 · 코딩',
    track: TRACK_HERO,
  },
  {
    id: 'station-3',
    name: 'Shoegaze & Dream Haze FM',
    subtitle: '몽환적인 기타 리버브와 인디 드림팝 논스톱 선곡',
    frequency: '104.7 MHz',
    listeners: '1,950명 청취 중',
    mood: '몽환 · 인디',
    track: TRACK_COMMUNITY_PICK,
  },
  {
    id: 'station-4',
    name: 'Midnight Neo-Soul Lounge',
    subtitle: '깊은 밤 감성을 채우는 네오 소울 & 어반 알앤비',
    frequency: '107.9 MHz',
    listeners: '2,310명 청취 중',
    mood: '그루브 · 감성',
    track: TRACK_RELEASE_RADAR,
  },
];

export interface GenreCategory {
  id: string;
  name: string;
  nameKo: string;
  tagline: string;
  color: string;
  trackCount: string;
  coverUrl: string;
  popularTracks: (Track & { rank: number; delta: string; listeners: string })[];
}

export const GENRE_CATEGORIES: GenreCategory[] = [
  {
    id: 'lofi',
    name: 'Lo-Fi & Chill Vibes',
    nameKo: '로파이 & 칠 바이브',
    tagline: '빗소리와 따뜻한 카세트 테이프 질감의 편안한 감성 비트',
    color: '#8A2BE2',
    trackCount: '1,420곡',
    coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
    popularTracks: [
      {
        ...TRACK_DAILY_MIX,
        rank: 1,
        delta: '0',
        listeners: '42.8K'
      },
      {
        id: 'lofi-2',
        title: 'Midnight Coffee Roasters',
        artist: 'Coffee & Tape',
        album: 'Aroma Sessions',
        duration: 184,
        coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
        genre: 'Lo-Fi & Chill Vibes',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 2,
        delta: '+1',
        listeners: '35.1K'
      },
      {
        id: 'lofi-3',
        title: 'Alleyway Lanterns',
        artist: 'Sumin Beat',
        album: 'Seoul Alley',
        duration: 198,
        coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
        genre: 'Lo-Fi & Chill Vibes',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 3,
        delta: '+3',
        listeners: '29.4K'
      },
      {
        id: 'lofi-4',
        title: 'Subway 2호선 서정곡',
        artist: '3AM Traveler',
        album: 'Night Metro',
        duration: 212,
        coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
        genre: 'Lo-Fi & Chill Vibes',
        isHiRes: false,
        bitrate: '16bit · 44.1kHz FLAC',
        rank: 4,
        delta: '-1',
        listeners: '24.2K'
      }
    ]
  },
  {
    id: 'ambient',
    name: 'Ambient & Deep Work',
    nameKo: '엠비언트 & 딥워크',
    tagline: '신경 과학 기반의 집중력 향상과 깊은 사색을 위한 사운드스케이프',
    color: '#6366f1',
    trackCount: '980곡',
    coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
    popularTracks: [
      {
        ...TRACK_HERO,
        rank: 1,
        delta: '0',
        listeners: '58.3K'
      },
      {
        id: 'ambient-2',
        title: 'Analog Resonance in Void',
        artist: 'K-Synth Lab',
        album: 'Modular Experiments',
        duration: 245,
        coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
        genre: 'Ambient / Drone',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
        rank: 2,
        delta: '+2',
        listeners: '41.2K'
      },
      {
        id: 'ambient-3',
        title: 'Binaural Theta Waves',
        artist: 'NeuroSound',
        album: 'Focus State Alpha',
        duration: 310,
        coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
        genre: 'Ambient / Sound Healing',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
        rank: 3,
        delta: '+1',
        listeners: '36.8K'
      },
      {
        id: 'ambient-4',
        title: 'Glasshouse Gardenia',
        artist: 'Aurora Sound',
        album: 'Botanical Echoes',
        duration: 220,
        coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
        genre: 'Ambient / Modern Classical',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 4,
        delta: '0',
        listeners: '28.1K'
      }
    ]
  },
  {
    id: 'indie',
    name: 'Indie & Shoegaze',
    nameKo: '인디 & 슈게이징',
    tagline: '공간계 이펙터와 리버브 페달의 몽환적인 음파와 서정적인 멜로디',
    color: '#a855f7',
    trackCount: '1,120곡',
    coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
    popularTracks: [
      {
        ...TRACK_COMMUNITY_PICK,
        rank: 1,
        delta: '+1',
        listeners: '51.2K'
      },
      {
        id: 'indie-2',
        title: 'Starlight Reverie',
        artist: 'Minseo (민서)',
        album: 'Constellation Dreams',
        duration: 185,
        coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
        genre: 'Indie Pop',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 2,
        delta: '-1',
        listeners: '44.7K'
      },
      {
        id: 'indie-3',
        title: '파도의 잔향 (Reverb Sea)',
        artist: 'Blue Harbor',
        album: 'Coastal Horizon',
        duration: 238,
        coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
        genre: 'Shoegaze / Dream Pop',
        isHiRes: true,
        bitrate: '24bit · 96kHz FLAC',
        rank: 3,
        delta: '+2',
        listeners: '32.4K'
      },
      {
        id: 'indie-4',
        title: '소음과 꽃다발',
        artist: 'Distortion Youth',
        album: 'Noise Garden',
        duration: 254,
        coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
        genre: 'Noise Pop / Indie Rock',
        isHiRes: false,
        bitrate: '16bit · 44.1kHz FLAC',
        rank: 4,
        delta: 'NEW',
        listeners: '27.9K'
      }
    ]
  },
  {
    id: 'rnb',
    name: 'R&B & Neo-Soul',
    nameKo: '알앤비 & 네오 소울',
    tagline: '감각적인 베이스 라인과 그루브한 어반 소울 보컬',
    color: '#ec4899',
    trackCount: '1,280곡',
    coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
    popularTracks: [
      {
        id: 'rnb-1',
        rank: 1,
        delta: '0',
        listeners: '64.1K',
        title: 'Midnight Velvet',
        artist: 'KAIROS',
        album: 'After 2AM Chronicles',
        duration: 218,
        coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
        genre: 'R&B / Soul',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
      },
      {
        ...TRACK_RELEASE_RADAR,
        rank: 2,
        delta: '+2',
        listeners: '49.3K'
      },
      {
        id: 'rnb-3',
        title: 'Warm Satin Sheets',
        artist: 'Dean Moon',
        album: 'Velvet Hour',
        duration: 205,
        coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
        genre: 'Neo-Soul',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
        rank: 3,
        delta: '-1',
        listeners: '38.0K'
      },
      {
        id: 'rnb-4',
        title: 'Seoul Night Groove',
        artist: 'R&B Avenue',
        album: 'Downtown Lights',
        duration: 226,
        coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
        genre: 'Contemporary R&B',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 4,
        delta: '+1',
        listeners: '31.5K'
      }
    ]
  },
  {
    id: 'electronic',
    name: 'Synthwave & Electronic',
    nameKo: '신스웨이브 & 일렉트로닉',
    tagline: '네온 시티의 밤을 질주하는 아날로그 신디사이저와 펄스 비트',
    color: '#3b82f6',
    trackCount: '1,050곡',
    coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
    popularTracks: [
      {
        id: 'elec-1',
        rank: 1,
        delta: '0',
        listeners: '72.4K',
        title: 'Neon Horizon',
        artist: 'Luna Gray',
        album: 'Cybernetic Nightfall',
        duration: 204,
        coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
        genre: 'Synthwave / Pop',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
      },
      {
        id: 'elec-2',
        title: 'Cyber Highway 2049',
        artist: 'Neon Pulse',
        album: 'Grid Runner',
        duration: 228,
        coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
        genre: 'Synthwave',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
        rank: 2,
        delta: '+1',
        listeners: '46.7K'
      },
      {
        id: 'elec-3',
        title: 'After Hours Groove',
        artist: 'DJ Soulscape',
        album: 'Seoul Beat Session 2026',
        duration: 240,
        coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
        genre: 'Nu-Jazz / Funk',
        isHiRes: false,
        bitrate: '16bit · 44.1kHz FLAC',
        rank: 3,
        delta: '-1',
        listeners: '39.2K'
      },
      {
        id: 'elec-4',
        title: 'Tokyo Twilight Run',
        artist: 'Overdrive 84',
        album: 'Outrun City',
        duration: 215,
        coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
        genre: 'Darksynth / Electro',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 4,
        delta: 'NEW',
        listeners: '33.8K'
      }
    ]
  },
  {
    id: 'jazz',
    name: 'Nu-Jazz & Acoustic',
    nameKo: '누재즈 & 어쿠스틱',
    tagline: '원목 어쿠스틱 악기의 따뜻한 울림과 세련된 재즈 하모니',
    color: '#eab308',
    trackCount: '860곡',
    coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
    popularTracks: [
      {
        id: 'jazz-1',
        title: 'City Lights (Acoustic)',
        artist: 'Hansol',
        album: 'Seoul Unplugged',
        duration: 198,
        coverUrl: '/src/assets/images/bento_rainy_chill_1794209401570.jpg',
        genre: 'Acoustic / Folk',
        isHiRes: true,
        bitrate: '24bit · 48kHz FLAC',
        rank: 1,
        delta: '+2',
        listeners: '38.5K'
      },
      {
        id: 'jazz-2',
        title: 'Warm Coffee & You',
        artist: 'Daydream Club',
        album: 'Sunday Morning Coffee',
        duration: 205,
        coverUrl: '/src/assets/images/bento_artist_radar_1794209401482.jpg',
        genre: 'Lo-Fi Jazz',
        isHiRes: true,
        bitrate: '24bit · 96kHz FLAC',
        rank: 2,
        delta: '-1',
        listeners: '34.2K'
      },
      {
        id: 'jazz-3',
        title: 'Blue Note Seoul',
        artist: 'Trio Quartet',
        album: 'Midnight Jam',
        duration: 270,
        coverUrl: '/src/assets/images/hero_ambient_music_1794209399931.jpg',
        genre: 'Modern Jazz',
        isHiRes: true,
        bitrate: '24bit · 96kHz Master',
        rank: 3,
        delta: '0',
        listeners: '26.4K'
      },
      {
        id: 'jazz-4',
        title: 'Sunday Terrace',
        artist: 'Autumn Breeze',
        album: 'Afternoon Sun',
        duration: 188,
        coverUrl: '/src/assets/images/bento_shoegaze_dream_1794209400447.jpg',
        genre: 'Bossa Nova / Acoustic',
        isHiRes: false,
        bitrate: '16bit · 44.1kHz FLAC',
        rank: 4,
        delta: '+1',
        listeners: '21.0K'
      }
    ]
  }
];

