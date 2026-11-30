import React, { useState } from 'react';
import { X, CheckCircle, Sparkles, Shield, Zap } from 'lucide-react';

interface PlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  price: string;
}

export const PlanModal: React.FC<PlanModalProps> = ({
  isOpen,
  onClose,
  planName,
  price,
}) => {
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleStart = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#191922] border border-purple-500/30 p-5 sm:p-6 md:p-8 shadow-[0_0_50px_rgba(138,43,226,0.35)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-white">플랜 가입 완료!</h3>
            <p className="text-sm text-neutral-300 mt-2">
              SoundWave {planName} 혜택이 지금 바로 활성화되었습니다.
            </p>
            <p className="text-xs text-purple-300 mt-3 font-mono">
              24-bit / 96kHz 무손실 스트리밍이 적용되었습니다.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#c084fc]" />
              <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                SoundWave Membership
              </span>
            </div>
            <h3 className="text-2xl font-black text-white">{planName} 시작하기</h3>
            <p className="text-sm text-neutral-400 mt-1">
              음악의 모든 디테일을 놓치지 않는 고해상도 사운드
            </p>

            {/* Price Box */}
            <div className="my-6 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs text-neutral-400">결제 예정 금액</span>
                <p className="text-2xl font-extrabold text-white mt-0.5">{price}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8A2BE2] text-white">
                30일 무료 체험
              </span>
            </div>

            {/* Guarantees */}
            <div className="space-y-2.5 text-xs text-neutral-300 mb-6">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>언제든지 수수료 없이 즉시 해지 가능</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400 shrink-0" />
                <span>가입 즉시 24bit/96kHz 스튜디오 음질 활성화</span>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              onClick={handleStart}
              className="w-full py-3.5 rounded-2xl bg-[#8A2BE2] hover:bg-[#9B42EC] text-white font-bold text-sm shadow-[0_0_25px_rgba(138,43,226,0.5)] transition-all active:scale-[0.98]"
            >
              체험 시작하기
            </button>
            <p className="text-[11px] text-center text-neutral-500 mt-3">
              체험 기간이 끝나기 7일 전 미리 알림을 보내드립니다.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
