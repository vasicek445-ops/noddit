'use client';

import { useState } from 'react';

interface EffectVariant {
  id: string;
  label: string;
}

interface Effect {
  id: string;
  timestamp: number;
  type: string;
  variants: EffectVariant[];
  selectedVariant: string | null;
  status: 'pending' | 'approved' | 'skipped' | 'regenerating';
}

const MOCK_EFFECTS: Effect[] = [
  {
    id: 'e1',
    timestamp: 3,
    type: 'text_overlay',
    variants: [
      { id: 'v1a', label: 'Velky titul' },
      { id: 'v1b', label: 'Spodni lisen' },
      { id: 'v1c', label: 'Animovany pop' },
    ],
    selectedVariant: null,
    status: 'pending',
  },
  {
    id: 'e2',
    timestamp: 5,
    type: 'greenscreen',
    variants: [
      { id: 'v2a', label: 'Mesto' },
      { id: 'v2b', label: 'Gradient' },
      { id: 'v2c', label: 'Studena' },
    ],
    selectedVariant: null,
    status: 'pending',
  },
  {
    id: 'e3',
    timestamp: 8,
    type: 'animation',
    variants: [
      { id: 'v3a', label: 'Zoom in' },
      { id: 'v3b', label: 'Shake' },
      { id: 'v3c', label: 'Glitch' },
    ],
    selectedVariant: null,
    status: 'pending',
  },
];

const TYPE_LABELS: Record<string, string> = {
  text_overlay: 'Text Overlay',
  greenscreen: 'Greenscreen',
  animation: 'Animace',
  filter: 'Filtr',
};

export default function EffectsPage() {
  const [effects, setEffects] = useState<Effect[]>(MOCK_EFFECTS);
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalEffects = effects.length;
  const remainingEffects = effects.filter((e) => e.status === 'pending').length;
  const currentEffect = effects[currentIndex];
  const totalDuration = 28; // mock total seconds

  const selectVariant = (variantId: string) => {
    setEffects((prev) =>
      prev.map((e, i) => (i === currentIndex ? { ...e, selectedVariant: variantId } : e))
    );
  };

  const approveEffect = () => {
    if (!currentEffect.selectedVariant) return;
    setEffects((prev) =>
      prev.map((e, i) => (i === currentIndex ? { ...e, status: 'approved' } : e))
    );
    goNext();
  };

  const skipEffect = () => {
    setEffects((prev) =>
      prev.map((e, i) => (i === currentIndex ? { ...e, status: 'skipped' } : e))
    );
    goNext();
  };

  const regenerateEffect = () => {
    setEffects((prev) =>
      prev.map((e, i) =>
        i === currentIndex ? { ...e, status: 'regenerating', selectedVariant: null } : e
      )
    );
    // Simulate regeneration
    setTimeout(() => {
      setEffects((prev) =>
        prev.map((e, i) => (i === currentIndex ? { ...e, status: 'pending' } : e))
      );
    }, 1500);
  };

  const goNext = () => {
    if (currentIndex < totalEffects - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const formatTimestamp = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const allDone = effects.every((e) => e.status !== 'pending' && e.status !== 'regenerating');

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Step Indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                    ${step === 2 ? 'bg-accent text-white' : step < 2 ? 'bg-green-500 text-white' : 'bg-white/5 text-muted'}
                  `}
                >
                  {step < 2 ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && <div className={`w-8 h-0.5 ${step <= 1 ? 'bg-accent' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>
          <span className="text-sm text-muted ml-2">Krok 2 ze 3 &mdash; Efekty</span>
        </div>

        {currentEffect ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Video Frame + Effect Overlay */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-surface overflow-hidden">
                <div className="aspect-video relative flex items-center justify-center">
                  {/* Effect type badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-accent/20 text-accent border border-accent/30">
                      {TYPE_LABELS[currentEffect.type] || currentEffect.type}
                    </span>
                  </div>

                  {/* Timestamp badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-black/50 text-white backdrop-blur-sm">
                      {formatTimestamp(currentEffect.timestamp)}
                    </span>
                  </div>

                  {/* Effect overlay simulation */}
                  {currentEffect.selectedVariant && (
                    <div className="absolute inset-0 border-2 border-accent/40 rounded-none z-10 pointer-events-none">
                      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-lg text-sm text-accent font-medium">
                        {currentEffect.variants.find((v) => v.id === currentEffect.selectedVariant)?.label}
                      </div>
                    </div>
                  )}

                  {/* Regenerating state */}
                  {currentEffect.status === 'regenerating' ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm text-muted">Generuji nove varianty...</span>
                    </div>
                  ) : (
                    <div className="text-muted/30">
                      <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-muted mb-2">
                  <span className="font-mono">
                    {formatTimestamp(currentEffect.timestamp)} / {formatTimestamp(totalDuration)}
                  </span>
                  <span>{remainingEffects} efektu zbyva</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all duration-500"
                    style={{ width: `${((currentIndex + 1) / totalEffects) * 100}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={approveEffect}
                  disabled={!currentEffect.selectedVariant || currentEffect.status === 'regenerating'}
                  className={`flex-1 py-3.5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2
                    ${currentEffect.selectedVariant && currentEffect.status !== 'regenerating'
                      ? 'bg-green-500 hover:bg-green-600 text-white cursor-pointer'
                      : 'bg-white/5 text-muted cursor-not-allowed'
                    }
                  `}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  YES
                </button>
                <button
                  onClick={skipEffect}
                  disabled={currentEffect.status === 'regenerating'}
                  className="flex-1 py-3.5 rounded-xl font-semibold bg-white/5 text-muted hover:bg-red-500/20 hover:text-red-400 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  NO
                </button>
                <button
                  onClick={regenerateEffect}
                  disabled={currentEffect.status === 'regenerating'}
                  className="flex-1 py-3.5 rounded-xl font-semibold bg-white/5 text-muted hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  CHANGE
                </button>
              </div>
            </div>

            {/* Right: Variant Thumbnails */}
            <div>
              <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">
                Vyberte variantu
              </h3>
              <div className="space-y-3">
                {currentEffect.variants.map((variant, idx) => (
                  <button
                    key={variant.id}
                    onClick={() => selectVariant(variant.id)}
                    disabled={currentEffect.status === 'regenerating'}
                    className={`
                      w-full rounded-xl border transition-all duration-200 overflow-hidden text-left
                      ${currentEffect.selectedVariant === variant.id
                        ? 'border-accent bg-accent/10 ring-1 ring-accent/30'
                        : 'border-white/5 bg-surface hover:border-white/15'
                      }
                      ${currentEffect.status === 'regenerating' ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
                    `}
                  >
                    {/* Thumbnail placeholder */}
                    <div className="aspect-video bg-white/[0.02] flex items-center justify-center relative">
                      <span className="text-3xl font-bold text-white/5">{idx + 1}</span>
                      {currentEffect.selectedVariant === variant.id && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium">{variant.label}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* All Done State */}
        {allDone && (
          <div className="mt-8">
            <button className="w-full py-4 rounded-xl text-lg font-semibold bg-accent hover:bg-accent-hover text-white transition-all duration-200">
              Pokracovat k publikaci &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
