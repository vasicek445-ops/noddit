'use client';

import { useState } from 'react';

interface Moment {
  id: string;
  startTs: string;
  endTs: string;
  label: string;
  status: 'pending' | 'approved' | 'rejected' | 'trimmed';
}

const INITIAL_MOMENTS: Moment[] = [
  { id: '1', startTs: '0:03', endTs: '0:08', label: 'Hook', status: 'pending' },
  { id: '2', startTs: '0:12', endTs: '0:18', label: 'Highlight', status: 'pending' },
  { id: '3', startTs: '0:24', endTs: '0:31', label: 'Twist', status: 'pending' },
  { id: '4', startTs: '0:38', endTs: '0:42', label: 'Highlight', status: 'pending' },
  { id: '5', startTs: '0:51', endTs: '0:58', label: 'CTA', status: 'pending' },
];

const LABEL_COLORS: Record<string, string> = {
  Hook: 'bg-accent',
  Highlight: 'bg-blue-500',
  Twist: 'bg-purple-500',
  CTA: 'bg-green-500',
};

export default function MomentsPage() {
  const [moments, setMoments] = useState<Moment[]>(INITIAL_MOMENTS);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const updateMomentStatus = (id: string, status: Moment['status']) => {
    setMoments((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const handleDragStart = (id: string) => {
    setDraggedId(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetId: string) => {
    if (!draggedId || draggedId === targetId) return;
    setMoments((prev) => {
      const items = [...prev];
      const dragIdx = items.findIndex((m) => m.id === draggedId);
      const dropIdx = items.findIndex((m) => m.id === targetId);
      const [removed] = items.splice(dragIdx, 1);
      items.splice(dropIdx, 0, removed);
      return items;
    });
    setDraggedId(null);
  };

  const approvedCount = moments.filter((m) => m.status === 'approved').length;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Step Indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                    ${step === 1 ? 'bg-accent text-white' : 'bg-white/5 text-muted'}
                  `}
                >
                  {step}
                </div>
                {step < 3 && <div className={`w-8 h-0.5 ${step < 1 ? 'bg-accent' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>
          <span className="text-sm text-muted ml-2">Krok 1 ze 3 &mdash; Momenty</span>
        </div>

        {/* Video Player Placeholder */}
        <div className="rounded-2xl bg-surface overflow-hidden mb-3">
          <div className="aspect-video relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
            <button className="relative z-10 w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors">
              <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 text-xs text-muted">
              00:00 / 01:02
            </div>
          </div>
        </div>

        {/* Timeline Bar */}
        <div className="rounded-lg bg-white/5 h-8 flex items-center px-1 gap-0.5 mb-8 overflow-hidden">
          {moments.map((moment) => {
            const color = LABEL_COLORS[moment.label] || 'bg-white/20';
            const opacity =
              moment.status === 'rejected'
                ? 'opacity-20'
                : moment.status === 'approved'
                  ? 'opacity-100'
                  : 'opacity-50';
            return (
              <div
                key={moment.id}
                className={`h-5 rounded-sm flex-1 ${color} ${opacity} transition-opacity duration-200`}
                title={`${moment.startTs} - ${moment.endTs} (${moment.label})`}
              />
            );
          })}
        </div>

        {/* Moments List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold">Navrzene momenty</h2>
            <span className="text-sm text-muted">{approvedCount} / {moments.length} schvaleno</span>
          </div>

          {moments.map((moment) => (
            <div
              key={moment.id}
              draggable
              onDragStart={() => handleDragStart(moment.id)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(moment.id)}
              className={`
                rounded-xl border transition-all duration-200 p-4
                ${draggedId === moment.id ? 'opacity-50 scale-95' : ''}
                ${moment.status === 'approved'
                  ? 'border-green-500/30 bg-green-500/5'
                  : moment.status === 'rejected'
                    ? 'border-red-500/20 bg-red-500/5 opacity-50'
                    : moment.status === 'trimmed'
                      ? 'border-white/20 bg-white/5'
                      : 'border-white/5 bg-surface'
                }
              `}
            >
              <div className="flex items-center gap-4">
                {/* Drag Handle */}
                <div className="cursor-grab active:cursor-grabbing text-muted hover:text-white transition-colors shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                  </svg>
                </div>

                {/* Thumbnail Placeholder */}
                <div className="w-20 h-14 rounded-lg bg-white/5 shrink-0 flex items-center justify-center overflow-hidden">
                  <svg className="w-6 h-6 text-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-mono font-medium">
                      {moment.startTs} &mdash; {moment.endTs}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${LABEL_COLORS[moment.label]} text-white`}>
                      {moment.label}
                    </span>
                  </div>
                  {moment.status !== 'pending' && (
                    <span className={`text-xs ${
                      moment.status === 'approved' ? 'text-green-400' :
                      moment.status === 'rejected' ? 'text-red-400' : 'text-muted'
                    }`}>
                      {moment.status === 'approved' ? 'Schvaleno' :
                       moment.status === 'rejected' ? 'Zamitnuto' : 'Oriznuto'}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => updateMomentStatus(moment.id, 'approved')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      moment.status === 'approved'
                        ? 'bg-green-500 text-white'
                        : 'bg-white/5 text-muted hover:bg-green-500/20 hover:text-green-400'
                    }`}
                    title="Schvalit"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => updateMomentStatus(moment.id, 'rejected')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      moment.status === 'rejected'
                        ? 'bg-red-500 text-white'
                        : 'bg-white/5 text-muted hover:bg-red-500/20 hover:text-red-400'
                    }`}
                    title="Zamitnout"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <button
                    onClick={() => updateMomentStatus(moment.id, 'trimmed')}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      moment.status === 'trimmed'
                        ? 'bg-white/20 text-white'
                        : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'
                    }`}
                    title="Oriznout"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <div className="mt-10">
          <button
            disabled={approvedCount === 0}
            className={`
              w-full py-4 rounded-xl text-lg font-semibold transition-all duration-200
              ${approvedCount > 0
                ? 'bg-accent hover:bg-accent-hover text-white cursor-pointer'
                : 'bg-white/5 text-muted cursor-not-allowed'
              }
            `}
          >
            Pokracovat k efektum &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
