/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { BentoGridSection } from './components/BentoGridSection';
import { PricingSection } from './components/PricingSection';
import { GlobalPlayer } from './components/GlobalPlayer';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import { QueueModal } from './components/QueueModal';
import { PlanModal } from './components/PlanModal';
import { ClickNoteEffect } from './components/ClickNoteEffect';
import {
  ExploreView,
  ChartsView,
  LibraryView,
  RadioView,
  FavoritesView,
  AudioSettingsView,
  SearchView,
  HomeWelcomeView,
  HistoryView,
} from './components/SidebarViews';

import { Track, HistoryEntry } from './types/music';
import {
  TRACK_HERO,
  ALL_TRACKS,
  EXTENDED_CHART_TRACKS,
  GENRE_CATEGORIES,
} from './data/mockTracks';
import { audioSynth } from './utils/audioSynth';

export default function App() {
  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('today');
  const [activeMoodFilter, setActiveMoodFilter] = useState('all');

  // Playback state
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACK_HERO);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(42); // simulated start point
  const [duration, setDuration] = useState<number>(TRACK_HERO.duration);
  const [volume, setVolume] = useState<number>(0.75);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['track-hero']));
  const [listeningHistory, setListeningHistory] = useState<HistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem('soundwave_listening_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const lastRecordedTrackIdRef = React.useRef<string | null>(null);

  // Utility modals state (only triggered from player/top-bar utility actions, never from sidebar)
  const [isAudioModalOpen, setIsAudioModalOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [selectedPlanModal, setSelectedPlanModal] = useState<{ isOpen: boolean; plan: string; price: string }>({
    isOpen: false,
    plan: '',
    price: ''
  });

  // Audio settings
  const [audioQuality, setAudioQuality] = useState('lossless');
  const [eqPreset, setEqPreset] = useState('SoundWave Signature');
  const [spatialAudio, setSpatialAudio] = useState(true);

  // Deduplicated catalog of all tracks for favorites & playback lookup
  const allKnownTracks = useMemo(() => {
    const map = new Map<string, Track>();
    [
      ...ALL_TRACKS,
      ...EXTENDED_CHART_TRACKS,
      ...GENRE_CATEGORIES.flatMap((g) => g.popularTracks),
    ].forEach((t) => {
      if (!map.has(t.id)) {
        map.set(t.id, t);
      }
    });
    return Array.from(map.values());
  }, []);

  // Playback simulation timer
  useEffect(() => {
    let timer: number | null = null;
    if (isPlaying) {
      audioSynth.start();
      audioSynth.setVolume(volume, isMuted);
      timer = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      audioSynth.pause();
    }

    return () => {
      if (timer !== null) clearInterval(timer);
    };
  }, [isPlaying, duration]);

  // Volume & Mute synchronization with Audio Synth
  useEffect(() => {
    audioSynth.setVolume(volume, isMuted);
  }, [volume, isMuted]);

  // Persist listening history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('soundwave_listening_history', JSON.stringify(listeningHistory));
    } catch {
      // ignore storage errors
    }
  }, [listeningHistory]);

  // Record played track into listening history whenever playback starts on a track
  useEffect(() => {
    if (!isPlaying) return;
    if (lastRecordedTrackIdRef.current === currentTrack.id) return;

    lastRecordedTrackIdRef.current = currentTrack.id;
    const now = Date.now();
    setListeningHistory((prev) => {
      const existing = prev.find((item) => item.track.id === currentTrack.id);
      const nextEntry: HistoryEntry = {
        track: currentTrack,
        lastPlayedAt: now,
        playCount: existing ? existing.playCount + 1 : 1,
      };
      return [nextEntry, ...prev.filter((item) => item.track.id !== currentTrack.id)];
    });
  }, [isPlaying, currentTrack]);

  // Track change / toggle synchronization
  const handleSelectTrack = (track: Track) => {
    if (currentTrack.id === track.id) {
      setIsPlaying((prev) => !prev);
      return;
    }
    setCurrentTrack(track);
    setDuration(track.duration);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  // Synchronized Play/Pause toggle
  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  // Hero Play Button specifically
  const handlePlayHeroTrack = () => {
    if (currentTrack.id === TRACK_HERO.id) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentTrack(TRACK_HERO);
      setDuration(TRACK_HERO.duration);
      setCurrentTime(0);
      setIsPlaying(true);
    }
  };

  // Skip tracks in playlist
  const handleNextTrack = () => {
    const currentIndex = ALL_TRACKS.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % ALL_TRACKS.length;
    const nextTrack = ALL_TRACKS[nextIndex];
    setCurrentTrack(nextTrack);
    setDuration(nextTrack.duration);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    const currentIndex = ALL_TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = currentIndex === -1 ? 0 : (currentIndex - 1 + ALL_TRACKS.length) % ALL_TRACKS.length;
    const prevTrack = ALL_TRACKS[prevIndex];
    setCurrentTrack(prevTrack);
    setDuration(prevTrack.duration);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  // Seek bar
  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime);
  };

  // Favorite toggle
  const handleToggleFavorite = (trackId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(trackId)) {
        next.delete(trackId);
      } else {
        next.add(trackId);
      }
      return next;
    });
  };

  // Switch sidebar tab cleanly (no popups)
  const handleSwitchTab = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to a section on the Today (main service) view
  const handleNavigateHomeSection = (sectionId: string) => {
    if (activeTab !== 'today') {
      setActiveTab('today');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Scroll to pricing section
  const handleNavigateToPricing = () => {
    handleNavigateHomeSection('pricing');
  };

  // Plan select
  const handleSelectPlan = (planName: string, price: string) => {
    setSelectedPlanModal({
      isOpen: true,
      plan: planName,
      price: price
    });
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#121212] text-neutral-100 flex font-sans antialiased selection:bg-[#8A2BE2] selection:text-white">
      <ClickNoteEffect />
      {/* 1. FIXED LEFT SIDEBAR (Responsive Minimal Icon-Only - renders dedicated view per icon) */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleSwitchTab}
        onOpenSettings={() => handleSwitchTab('settings')}
      />

      {/* 2. CENTRAL MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col pl-[56px] sm:pl-[68px] md:pl-[80px] pb-[88px] sm:pb-[98px] md:pb-[110px] min-w-0 max-w-full">
        {/* Top Bar Header */}
        <TopNav
          currentSection={activeTab}
          onNavigateToPricing={handleNavigateToPricing}
          onOpenExplore={() => handleSwitchTab('explore')}
          onOpenCharts={() => handleSwitchTab('charts')}
          onNavigateHomeSection={handleNavigateHomeSection}
        />

        {/* Scrollable Container */}
        <main className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 md:px-10 pt-4 sm:pt-6">
          {activeTab === 'home' && (
            <HomeWelcomeView onStartApp={() => handleSwitchTab('today')} />
          )}

          {activeTab === 'today' && (
            <>
              {/* Mood / Category Segmented Buttons */}
              <div className="flex items-center gap-1.5 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 scrollbar-none">
                {[
                  { id: 'all', label: '전체 추천' },
                  { id: 'focus', label: '집중 & 딥워크' },
                  { id: 'chill', label: '휴식 & Lo-Fi' },
                  { id: 'indie', label: '인디 & 슈게이징' },
                  { id: 'spatial', label: '3D 공간 음향' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveMoodFilter(cat.id)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs md:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                      activeMoodFilter === cat.id
                        ? 'bg-white text-black shadow-md'
                        : 'bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* 4.1 HERO SECTION */}
              <HeroSection
                heroTrack={TRACK_HERO}
                isPlaying={isPlaying}
                isCurrentTrackPlaying={currentTrack.id === TRACK_HERO.id}
                onPlayHeroTrack={handlePlayHeroTrack}
                onOpenTrackList={() => handleSwitchTab('library')}
              />

              {/* 4.2 BENTO GRID SECTION */}
              <BentoGridSection
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onSelectAndPlayTrack={handleSelectTrack}
                onOpenChartModal={() => handleSwitchTab('charts')}
              />

              {/* 4.3 PRICING SECTION */}
              <PricingSection onSelectPlan={handleSelectPlan} />
            </>
          )}

          {activeTab === 'search' && (
            <SearchView
              allKnownTracks={allKnownTracks}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              favorites={favorites}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'explore' && (
            <ExploreView
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              favorites={favorites}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'library' && (
            <LibraryView
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              favorites={favorites}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'radio' && (
            <RadioView
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              onSelectTrack={handleSelectTrack}
            />
          )}

          {activeTab === 'charts' && (
            <ChartsView
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              favorites={favorites}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'favorites' && (
            <FavoritesView
              allKnownTracks={allKnownTracks}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              favorites={favorites}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'history' && (
            <HistoryView
              history={listeningHistory}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              favorites={favorites}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={handleToggleFavorite}
              onClearHistory={() => {
                setListeningHistory([]);
                lastRecordedTrackIdRef.current = null;
              }}
            />
          )}

          {activeTab === 'settings' && (
            <AudioSettingsView
              selectedQuality={audioQuality}
              onSelectQuality={setAudioQuality}
              selectedPreset={eqPreset}
              onSelectPreset={setEqPreset}
              spatialAudio={spatialAudio}
              onToggleSpatialAudio={() => setSpatialAudio((prev) => !prev)}
            />
          )}

          {/* Minimalist Footnote Footer */}
          <footer className="pt-8 sm:pt-10 pb-6 sm:pb-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs text-neutral-500 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
              <span className="font-bold text-neutral-400">SoundWave Studio Inc.</span>
              <span aria-hidden="true">·</span>
              <span>24-bit / 96kHz Lossless Audio Certified</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-neutral-400">
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors whitespace-nowrap cursor-pointer">이용약관</button>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors whitespace-nowrap cursor-pointer">개인정보처리방침</button>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors whitespace-nowrap cursor-pointer">오디오 랩 라이선스</button>
            </div>
          </footer>
        </main>
      </div>

      {/* 3. FIXED BOTTOM GLOBAL PLAYER (90px height, Sticky) */}
      <GlobalPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onNextTrack={handleNextTrack}
        onPrevTrack={handlePrevTrack}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        isMuted={isMuted}
        onVolumeChange={(val) => {
          setVolume(val);
          if (isMuted && val > 0) setIsMuted(false);
        }}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        isFavorite={favorites.has(currentTrack.id)}
        onToggleFavorite={() => handleToggleFavorite(currentTrack.id)}
        onOpenQueue={() => setIsQueueOpen(true)}
        onOpenEQ={() => setIsAudioModalOpen(true)}
      />

      {/* Utility Modals */}
      <AudioSettingsModal
        isOpen={isAudioModalOpen}
        onClose={() => setIsAudioModalOpen(false)}
        selectedQuality={audioQuality}
        onSelectQuality={setAudioQuality}
        selectedPreset={eqPreset}
        onSelectPreset={setEqPreset}
        spatialAudio={spatialAudio}
        onToggleSpatialAudio={() => setSpatialAudio(!spatialAudio)}
      />

      <QueueModal
        isOpen={isQueueOpen}
        onClose={() => setIsQueueOpen(false)}
        playlist={ALL_TRACKS}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onSelectTrack={handleSelectTrack}
      />

      <PlanModal
        isOpen={selectedPlanModal.isOpen}
        onClose={() => setSelectedPlanModal({ isOpen: false, plan: '', price: '' })}
        planName={selectedPlanModal.plan}
        price={selectedPlanModal.price}
      />
    </div>
  );
}
