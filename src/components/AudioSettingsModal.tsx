import React from 'react';
import { X, Sliders, Check, Sparkles, Volume2, Shield } from 'lucide-react';

interface AudioSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedQuality: string;
  onSelectQuality: (quality: string) => void;
  selectedPreset: string;
  onSelectPreset: (preset: string) => void;
  spatialAudio: boolean;
  onToggleSpatialAudio: () => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({
  isOpen,
  onClose,
  selectedQuality,
  onSelectQuality,
  selectedPreset,
  onSelectPreset,
  spatialAudio,
  onToggleSpatialAudio,
}) => {
  if (!isOpen) return null;

  const qualities = [
    { id: 'standard', name: '일반 음질', detail: 'AAC 128 kbps (데이터 절약)' },
    { id: 'high', name: '고음질', detail: 'MP3 320 kbps (균형 잡힌 사운드)' },
    { id: 'lossless', name: '무손실 스튜디오 마스터 (권장)', detail: 'FLAC 24-bit / 96kHz (스튜디오 원음)', badge: 'Master' },
  ];

  const eqPresets = [
    'SoundWave Signature',
    'Deep Bass Boost',
    'Lo-Fi Warm Tape',
    'Crisp Vocal & Acoustic',
    'Flat Reference'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#18181f] border border-white/10 p-5 sm:p-6 md:p-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#8A2BE2]/20 border border-[#8A2BE2]/40 flex items-center justify-center text-[#c084fc]">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">오디오 설정 & 이퀄라이저</h3>
              <p className="text-xs text-neutral-400">사운드 엔진 음질 및 공간 음향 조절</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-5 space-y-6">
          {/* Audio Quality Selection */}
          <div>
            <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block mb-2.5">
              스트리밍 오디오 음질
            </label>
            <div className="space-y-2">
              {qualities.map((q) => {
                const isSelected = selectedQuality === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => onSelectQuality(q.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#8A2BE2]/20 border-[#8A2BE2] shadow-[0_0_15px_rgba(138,43,226,0.25)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-neutral-300'}`}>
                          {q.name}
                        </span>
                        {q.badge && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#8A2BE2] text-white">
                            {q.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-400 mt-0.5">{q.detail}</p>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#c084fc] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Equalizer Presets */}
          <div>
            <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block mb-2.5">
              이퀄라이저 프리셋
            </label>
            <div className="flex flex-wrap gap-2">
              {eqPresets.map((preset) => {
                const isSelected = selectedPreset === preset;
                return (
                  <button
                    key={preset}
                    onClick={() => onSelectPreset(preset)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-xl border transition-all ${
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

          {/* Dolby Atmos Spatial Audio Toggle */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">Dolby Atmos 공간 음향</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  PRO
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">360도 몰입형 가상 서라운드 음향 효과 적용</p>
            </div>
            <button
              onClick={onToggleSpatialAudio}
              className={`w-12 h-6 rounded-full transition-colors relative ${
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

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors"
          >
            설정 완료
          </button>
        </div>
      </div>
    </div>
  );
};
