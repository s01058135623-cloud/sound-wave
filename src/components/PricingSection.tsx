import React, { useState } from 'react';
import { Check, Sparkles, ShieldCheck, Zap, Smartphone, Radio, Download, Volume2 } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (planName: string, price: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  // Billing cycle state: false = monthly, true = annual
  const [isAnnual, setIsAnnual] = useState(false);

  const premiumPrice = isAnnual ? '₩109,000 / 년' : '₩10,900 / 월';
  const premiumPeriodNote = isAnnual ? '월 ₩9,083 상당 · 2개월 무료 혜택' : '언제든 위약금 없이 해지 가능';

  return (
    <section id="pricing" className="w-full mb-14 md:mb-20 select-none scroll-mt-24">
      {/* Title & Subheading */}
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <span className="text-[11px] sm:text-xs font-semibold text-[#c084fc] tracking-widest uppercase">
          Pricing & Membership
        </span>
        <h2 className="text-[clamp(1.375rem,3.8vw,2.25rem)] font-black text-white tracking-tight mt-2 text-balance break-keep">
          취향에 맞는 플랜으로 서비스를 누려보세요
        </h2>
        <p className="mt-2.5 sm:mt-3 text-[clamp(0.8125rem,1.6vw,1rem)] text-neutral-400 break-keep">
          첫 1개월은 누구나 무료 체험. 위약금 없이 언제든지 해지할 수 있습니다.
        </p>

        {/* Toggle Switch: [월간 결제] / [연간 결제 (2개월 무료)] */}
        <div className="mt-6 sm:mt-8 inline-flex items-center max-w-full p-1 sm:p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setIsAnnual(false)}
            className={`px-3 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs md:text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
              !isAnnual
                ? 'bg-white text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            월간 결제
          </button>

          <button
            type="button"
            onClick={() => setIsAnnual(true)}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs md:text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
              isAnnual
                ? 'bg-[#8A2BE2] text-white shadow-[0_0_20px_rgba(138,43,226,0.5)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <span>연간 결제</span>
            <span
              className={`text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full font-bold tracking-tight ${
                isAnnual ? 'bg-white/20 text-white' : 'bg-[#8A2BE2]/30 text-purple-300'
              }`}
            >
              2개월 무료
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto items-stretch">
        {/* FREE PLAN */}
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 glass-panel p-5 sm:p-7 md:p-8 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-white">Free 플랜</h3>
              <span className="text-xs font-medium text-neutral-400">베이직</span>
            </div>
            <p className="text-xs text-neutral-400 mt-1 break-keep">부담 없이 가볍게 음악을 듣고 싶을 때</p>

            {/* Price Display */}
            <div className="mt-5 sm:mt-6 flex items-baseline gap-1">
              <span className="text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold text-white">₩0</span>
              <span className="text-xs sm:text-sm text-neutral-400">/ 월</span>
            </div>
            <p className="text-xs text-neutral-500 mt-1 font-mono">신용카드 등록 불필요</p>

            {/* Feature List */}
            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/5 space-y-3 sm:space-y-3.5 text-xs sm:text-sm text-neutral-300">
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-neutral-500 shrink-0" />
                <span>기본 음질 (128kbps AAC)</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-neutral-500 shrink-0" />
                <span>모바일 전용 재생</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-500">
                <span className="w-4 h-4 rounded-full border border-neutral-600 flex items-center justify-center text-[10px] shrink-0 font-bold">
                  ✕
                </span>
                <span>오프라인 다운로드 불가</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-500">
                <span className="w-4 h-4 rounded-full border border-neutral-600 flex items-center justify-center text-[10px] shrink-0 font-bold">
                  ✕
                </span>
                <span>곡 간 오디오 광고 포함</span>
              </div>
            </div>
          </div>

          {/* Outline CTA Button */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/5">
            <button
              onClick={() => onSelectPlan('Free 플랜', '₩0')}
              className="w-full py-3 sm:py-3.5 px-4 rounded-2xl border border-white/20 text-neutral-200 font-semibold text-xs sm:text-sm hover:bg-white/5 hover:text-white hover:border-white/40 active:scale-[0.98] transition-all duration-200"
            >
              무료로 시작하기
            </button>
          </div>
        </div>

        {/* PREMIUM PLAN (Visually emphasized with gradient border and neon glow) */}
        <div className="relative rounded-2xl sm:rounded-3xl border-2 border-[#8A2BE2] bg-gradient-to-b from-[#8A2BE2]/15 via-[#1a102c]/60 to-[#121212]/95 backdrop-blur-2xl p-5 sm:p-7 md:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(138,43,226,0.3)] hover:shadow-[0_0_55px_rgba(138,43,226,0.45)] transition-all duration-300 mt-3 md:mt-0">
          {/* Most popular floating tag */}
          <div className="absolute -top-3.5 right-4 sm:right-8">
            <span className="px-3 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-[#8A2BE2] text-white shadow-md flex items-center gap-1.5 whitespace-nowrap">
              <Sparkles className="w-3 h-3 text-purple-200" />
              가장 인기 있는 플랜
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-black text-white flex flex-wrap items-center gap-2">
                <span>Premium 플랜</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-200 border border-purple-500/40">
                  Hi-Res Lossless
                </span>
              </h3>
            </div>
            <p className="text-xs text-purple-200/80 mt-1">스튜디오 원음 그대로의 감동</p>

            {/* Dynamic Price Display */}
            <div className="mt-5 sm:mt-6 flex items-baseline gap-1.5">
              <span className="text-[clamp(1.75rem,4vw,2.25rem)] font-extrabold text-white tracking-tight">
                {premiumPrice}
              </span>
            </div>
            <p className="text-xs text-[#c084fc] mt-1 font-medium">
              {premiumPeriodNote}
            </p>

            {/* Feature List */}
            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-purple-500/20 space-y-3 sm:space-y-3.5 text-xs sm:text-sm text-neutral-200">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#8A2BE2]/30 border border-[#8A2BE2] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-purple-200 font-bold" />
                </div>
                <span className="font-medium text-white break-keep">
                  24-bit / 96kHz 무손실 스튜디오 고음질 (FLAC)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#8A2BE2]/30 border border-[#8A2BE2] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-purple-200 font-bold" />
                </div>
                <span className="break-keep">광고 없는 끊김 없는 무제한 스트리밍</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#8A2BE2]/30 border border-[#8A2BE2] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-purple-200 font-bold" />
                </div>
                <span className="break-keep">오프라인 무제한 다운로드 & 저장</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#8A2BE2]/30 border border-[#8A2BE2] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-purple-200 font-bold" />
                </div>
                <span className="break-keep">모든 기기 연속 재생 (PC, 태블릿, 모바일, 카플레이)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#8A2BE2]/30 border border-[#8A2BE2] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-purple-200 font-bold" />
                </div>
                <span className="break-keep">돌비 애트모스(Dolby Atmos) 3D 공간 음향 지원</span>
              </div>
            </div>
          </div>

          {/* Solid Neon CTA Button */}
          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-purple-500/20">
            <button
              onClick={() => onSelectPlan('Premium 플랜', premiumPrice)}
              className="w-full py-3 sm:py-3.5 px-4 rounded-2xl bg-[#8A2BE2] hover:bg-[#9936f0] text-white font-bold text-xs sm:text-sm shadow-[0_0_25px_rgba(138,43,226,0.6)] hover:shadow-[0_0_35px_rgba(138,43,226,0.8)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 fill-current text-purple-200" />
              <span>1개월 무료 체험 시작하기</span>
            </button>
            <p className="text-[11px] text-center text-neutral-400 mt-2 break-keep">
              체험 기간 종료 전 알림 발송 · 1개월 후 자동 결제 (언제든 취소 가능)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
