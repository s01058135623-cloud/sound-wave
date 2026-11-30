import React from 'react';
import { Sparkles } from 'lucide-react';

interface TopNavProps {
  onNavigateToPricing: () => void;
  onOpenExplore?: () => void;
  onOpenCharts?: () => void;
  onNavigateHomeSection?: (sectionId: string) => void;
  currentSection: string;
}

export const TopNav: React.FC<TopNavProps> = ({
  onNavigateToPricing,
  onOpenExplore,
  onOpenCharts,
  onNavigateHomeSection,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full h-14 sm:h-16 bg-[#121212]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 px-3.5 sm:px-6 lg:px-8">
      {/* Zone 1: Single text element wordmark */}
      <button
        type="button"
        onClick={() => onNavigateHomeSection?.('hero')}
        className="flex items-center gap-2 sm:gap-2.5 text-[clamp(1rem,2.2vw,1.125rem)] font-bold tracking-tight text-white whitespace-nowrap shrink-0 group cursor-pointer"
      >
        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#8A2BE2] shadow-[0_0_10px_#8A2BE2]" />
        <span className="bg-gradient-to-r from-white via-white to-purple-200 bg-clip-text text-transparent">
          SoundWave
        </span>
      </button>

      {/* Zone 2: 4-5 concise single-line nav links */}
      <nav className="hidden md:flex items-center md:gap-3.5 lg:gap-7 text-xs lg:text-sm font-medium text-neutral-300">
        <button
          type="button"
          onClick={() => onNavigateHomeSection?.('hero')}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#8A2BE2] cursor-pointer"
        >
          투데이
        </button>
        <button
          type="button"
          onClick={onOpenExplore}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#8A2BE2] cursor-pointer"
        >
          장르 둘러보기
        </button>
        <button
          type="button"
          onClick={() => onNavigateHomeSection?.('bentogrid')}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#8A2BE2] cursor-pointer"
        >
          마이 믹스
        </button>
        <button
          type="button"
          onClick={onOpenCharts}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#8A2BE2] cursor-pointer"
        >
          실시간 차트
        </button>
        <button
          type="button"
          onClick={onNavigateToPricing}
          className="hover:text-white transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#8A2BE2] cursor-pointer"
        >
          멤버십 요금제
        </button>
      </nav>

      {/* Zone 3: 1 primary action */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          onClick={onNavigateToPricing}
          className="px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold text-white bg-gradient-to-r from-[#8A2BE2] to-[#9933f0] hover:from-[#943beb] hover:to-[#a855f7] rounded-xl shadow-[0_0_20px_rgba(138,43,226,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-200" />
          <span>프리미엄 시작하기</span>
        </button>
      </div>
    </header>
  );
};
