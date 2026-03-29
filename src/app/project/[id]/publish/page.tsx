'use client';

import { useState } from 'react';

type PublishMode = 'now' | 'schedule' | 'download';

export default function PublishPage() {
  const [caption, setCaption] = useState(
    'Tohle video zmeni tvuj pohled na produktivitu 🔥\n\nCely navod na profilu 👆'
  );
  const [hashtags, setHashtags] = useState('#reels #productivity #czechcreator #noddit');
  const [publishMode, setPublishMode] = useState<PublishMode>('now');
  const [selectedAccount, setSelectedAccount] = useState('my_instagram');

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
                    ${step === 3
                      ? 'bg-accent text-white'
                      : 'bg-green-500 text-white'
                    }
                  `}
                >
                  {step < 3 ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && <div className="w-8 h-0.5 bg-accent" />}
              </div>
            ))}
          </div>
          <span className="text-sm text-muted ml-2">Krok 3 ze 3 &mdash; Publikace</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Reel Preview (9:16) */}
          <div className="flex justify-center">
            <div className="w-full max-w-[300px]">
              <div className="rounded-2xl bg-surface overflow-hidden border border-white/5">
                {/* Phone-like frame */}
                <div className="aspect-[9/16] relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />

                  {/* Play button */}
                  <button className="relative z-10 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors">
                    <svg className="w-7 h-7 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>

                  {/* Duration badge */}
                  <div className="absolute bottom-3 right-3 text-xs font-mono px-2 py-1 rounded bg-black/60 text-white/80 backdrop-blur-sm">
                    00:28
                  </div>

                  {/* Noddit watermark */}
                  <div className="absolute top-3 left-3 text-xs font-bold text-white/20">
                    NODDIT
                  </div>
                </div>
              </div>

              {/* Quality indicator */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-muted">1080x1920 &middot; 30fps &middot; H.264</span>
              </div>
            </div>
          </div>

          {/* Right: Publish Settings */}
          <div className="space-y-6">
            {/* Caption */}
            <div>
              <label className="block text-sm font-semibold mb-2">Popisek</label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={4}
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 resize-none transition-colors"
                placeholder="Napiste popisek k vasemu Reelu..."
              />
              <div className="flex justify-end mt-1">
                <span className={`text-xs ${caption.length > 2200 ? 'text-red-400' : 'text-muted'}`}>
                  {caption.length} / 2 200
                </span>
              </div>
            </div>

            {/* Hashtags */}
            <div>
              <label className="block text-sm font-semibold mb-2">Hashtagy</label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-colors"
                placeholder="#reels #ai #content"
              />
              <p className="text-xs text-muted mt-1">
                {hashtags.split('#').filter(Boolean).length} hashtagu
              </p>
            </div>

            {/* Instagram Account */}
            <div>
              <label className="block text-sm font-semibold mb-2">Instagram ucet</label>
              <div className="relative">
                <select
                  value={selectedAccount}
                  onChange={(e) => setSelectedAccount(e.target.value)}
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 appearance-none cursor-pointer transition-colors"
                >
                  <option value="my_instagram">@my_instagram</option>
                  <option value="connect">+ Pripojit ucet</option>
                </select>
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Publish Mode */}
            <div>
              <label className="block text-sm font-semibold mb-3">Zpusob publikace</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setPublishMode('now')}
                  className={`rounded-xl border p-4 text-center transition-all duration-200 ${
                    publishMode === 'now'
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/5 bg-surface text-muted hover:border-white/10'
                  }`}
                >
                  <svg className="w-6 h-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  <p className="text-xs font-medium">Publikovat nyni</p>
                </button>
                <button
                  onClick={() => setPublishMode('schedule')}
                  className={`rounded-xl border p-4 text-center transition-all duration-200 ${
                    publishMode === 'schedule'
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/5 bg-surface text-muted hover:border-white/10'
                  }`}
                >
                  <svg className="w-6 h-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs font-medium">Naplanovat</p>
                </button>
                <button
                  onClick={() => setPublishMode('download')}
                  className={`rounded-xl border p-4 text-center transition-all duration-200 ${
                    publishMode === 'download'
                      ? 'border-accent bg-accent/10 text-white'
                      : 'border-white/5 bg-surface text-muted hover:border-white/10'
                  }`}
                >
                  <svg className="w-6 h-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <p className="text-xs font-medium">Stahnout MP4</p>
                </button>
              </div>
            </div>

            {/* Schedule picker (shown only when schedule mode) */}
            {publishMode === 'schedule' && (
              <div className="animate-fade-in">
                <label className="block text-sm font-semibold mb-2">Datum a cas</label>
                <input
                  type="datetime-local"
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-colors"
                />
                <p className="text-xs text-muted mt-1">Doporuceny cas: 18:00 - 21:00 CET</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              className="w-full py-4 rounded-xl text-lg font-semibold bg-accent hover:bg-accent-hover text-white transition-all duration-200 animate-pulse-glow mt-4"
            >
              {publishMode === 'now'
                ? 'Publikovat nyni'
                : publishMode === 'schedule'
                  ? 'Naplanovat publikaci'
                  : 'Stahnout MP4'}
            </button>

            {/* Credit info */}
            <p className="text-center text-xs text-muted">
              Tato akce spotrebuje 1 kredit &middot; Zbyva: 9 kreditu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
