import React from 'react';
import {
  Home,
  Search,
  Compass,
  Music2,
  Radio,
  Flame,
  SlidersHorizontal,
  Heart,
  History,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenSettings?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
}) => {
  const navItems = [
    { id: 'home', icon: Home, label: '홈 (Home)' },
    { id: 'search', icon: Search, label: '검색 (Search)' },
    { id: 'explore', icon: Compass, label: '둘러보기 (Explore)' },
    { id: 'library', icon: Music2, label: '내 보관함 (Library)' },
    { id: 'radio', icon: Radio, label: '스테이션 & 라디오 (Radio)' },
    { id: 'charts', icon: Flame, label: '실시간 차트 (Charts)' },
    { id: 'favorites', icon: Heart, label: '좋아요한 음악 (Favorites)' },
    { id: 'history', icon: History, label: '최근 들은 노래 (History)' },
  ];

  return (
    <aside
      aria-label="메인 네비게이션"
      className="fixed left-0 top-0 bottom-[72px] sm:bottom-[80px] md:bottom-[90px] w-[56px] sm:w-[68px] md:w-[80px] z-40 bg-[#121212]/95 backdrop-blur-2xl border-r border-white/5 flex flex-col items-center py-3 sm:py-4 justify-between overflow-y-auto overflow-x-hidden select-none"
    >
      {/* Brand Icon (Minimalist SoundWave Glyph) */}
      <div className="flex flex-col items-center gap-3 sm:gap-4">
        <button
          onClick={() => onSelectTab('today')}
          className="relative group w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#8A2BE2] to-[#c084fc] flex items-center justify-center text-white shadow-[0_0_20px_rgba(138,43,226,0.4)] transition-transform duration-200 hover:scale-105 active:scale-95"
          title="SoundWave 투데이"
        >
          {/* Animated Wave Bars Logo */}
          <div className="flex items-end gap-0.5 sm:gap-1 h-4 sm:h-5">
            <span className="w-0.5 sm:w-1 bg-white rounded-full h-2.5 sm:h-3 group-hover:h-4 sm:group-hover:h-5 transition-all duration-300" />
            <span className="w-0.5 sm:w-1 bg-white rounded-full h-4 sm:h-5 group-hover:h-2.5 sm:group-hover:h-3 transition-all duration-300" />
            <span className="w-0.5 sm:w-1 bg-white rounded-full h-1.5 sm:h-2 group-hover:h-3 sm:group-hover:h-4 transition-all duration-300" />
            <span className="w-0.5 sm:w-1 bg-white rounded-full h-3 sm:h-4 group-hover:h-1.5 sm:group-hover:h-2 transition-all duration-300" />
          </div>
        </button>

        {/* Primary Navigation Icons */}
        <nav className="flex flex-col items-center gap-1 sm:gap-1.5 mt-0.5 sm:mt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                title={item.label}
                className={`relative w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(138,43,226,0.25)]'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 sm:h-5 rounded-r bg-[#8A2BE2] shadow-[0_0_8px_#8A2BE2]" />
                )}
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-[#a855f7]' : ''}`} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Icons */}
      <div className="flex flex-col items-center gap-2 sm:gap-3 pt-2">
        {/* Equalizer & Audio Setting Toggle */}
        <button
          onClick={onOpenSettings}
          title="오디오 설정 및 이퀄라이저"
          className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
            activeTab === 'settings'
              ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(138,43,226,0.25)]'
              : 'text-neutral-400 hover:text-white hover:bg-white/5'
          }`}
        >
          {activeTab === 'settings' && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 sm:h-5 rounded-r bg-[#8A2BE2] shadow-[0_0_8px_#8A2BE2]" />
          )}
          <SlidersHorizontal className={`w-4 h-4 sm:w-5 sm:h-5 ${activeTab === 'settings' ? 'text-[#a855f7]' : ''}`} />
        </button>

        {/* Hi-Res Indicator Icon */}
        <div
          title="24-bit / 96kHz 무손실 스트리밍 활성화됨"
          className="w-7 h-6 sm:w-8 sm:h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-[#c084fc] tracking-tighter"
        >
          HI·RES
        </div>

        {/* User Profile Avatar */}
        <div className="relative mt-1 sm:mt-2">
          <button
            title="마이 프로필"
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-700 border border-white/15 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-[#8A2BE2] transition-all duration-200"
          >
            <span className="text-[10px] sm:text-xs font-semibold text-neutral-200">SW</span>
          </button>
          <span className="absolute bottom-0 right-0 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-emerald-400 border-2 border-[#121212] rounded-full" />
        </div>
      </div>
    </aside>
  );
};
