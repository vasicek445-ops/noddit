'use client';

import { useState, useRef, useCallback } from 'react';

const PRESETS = [
  {
    id: 'energetic',
    name: 'Energicky',
    description: 'Rychle strihy, zoom efekty, dynamicka hudba',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'minimal',
    name: 'Minimalisticky',
    description: 'Ciste strihy, jemne prechody, bez prehaneni',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
      </svg>
    ),
  },
  {
    id: 'professional',
    name: 'Profesionalni',
    description: 'Korporatni styl, titulky, brand barvy',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.193 23.193 0 0112 15c-3.183 0-6.22-.64-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'Vlastni nastaveni efektu a stylu',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
];

const MUSIC_MOODS = ['Happy', 'Dramatic', 'Chill', 'None'] as const;
const LANGUAGES = ['CZ', 'SK', 'DE'] as const;

export default function NewProjectPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState('energetic');
  const [musicMood, setMusicMood] = useState<string>('Happy');
  const [language, setLanguage] = useState<string>('CZ');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === 'video/mp4' || droppedFile.type === 'video/quicktime')) {
      setFile(droppedFile);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <a href="/dashboard" className="text-muted hover:text-white transition-colors text-sm mb-4 inline-flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Dashboard
          </a>
          <h1 className="text-3xl font-bold mt-2">Novy projekt</h1>
          <p className="text-muted mt-1">Nahrajte video a zvolte styl vaseho Reelu</p>
        </div>

        {/* Upload Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative rounded-2xl border-2 border-dashed cursor-pointer
            flex flex-col items-center justify-center py-20 px-6 transition-all duration-200
            ${isDragging
              ? 'border-accent bg-accent/5 scale-[1.01]'
              : file
                ? 'border-green-500/50 bg-green-500/5'
                : 'border-white/10 bg-surface hover:border-white/20 hover:bg-white/[0.03]'
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/quicktime,.mp4,.mov"
            onChange={handleFileSelect}
            className="hidden"
          />

          {file ? (
            <>
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg font-semibold">{file.name}</p>
              <p className="text-muted text-sm mt-1">{formatFileSize(file.size)}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
                className="mt-3 text-sm text-muted hover:text-white transition-colors underline underline-offset-2"
              >
                Zmenit soubor
              </button>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold mb-1">Nahrajte video</h2>
              <p className="text-muted text-sm text-center">
                Pretahnte soubor sem nebo kliknete pro vyber
              </p>
              <p className="text-muted/60 text-xs mt-3">
                MP4 / MOV &middot; max 10 min &middot; max 500 MB
              </p>
            </>
          )}
        </div>

        {/* Preset Selector */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold mb-4">Styl</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setSelectedPreset(preset.id)}
                className={`
                  rounded-xl p-4 text-left transition-all duration-200 border
                  ${selectedPreset === preset.id
                    ? 'border-accent bg-accent/10 text-white'
                    : 'border-white/5 bg-surface hover:border-white/10 text-muted hover:text-white'
                  }
                `}
              >
                <div className={`mb-3 ${selectedPreset === preset.id ? 'text-accent' : ''}`}>
                  {preset.icon}
                </div>
                <p className="font-medium text-sm">{preset.name}</p>
                <p className="text-xs text-muted mt-1 leading-relaxed">{preset.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Music Mood & Language */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Music Mood */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nalada hudby</h3>
            <div className="flex flex-wrap gap-2">
              {MUSIC_MOODS.map((mood) => (
                <button
                  key={mood}
                  onClick={() => setMusicMood(mood)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
                    ${musicMood === mood
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-white/10 bg-surface text-muted hover:text-white hover:border-white/20'
                    }
                  `}
                >
                  {mood === 'Happy' && '🎉 '}
                  {mood === 'Dramatic' && '🎬 '}
                  {mood === 'Chill' && '😌 '}
                  {mood === 'None' && '🔇 '}
                  {mood}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Jazyk titulku</h3>
            <div className="flex gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`
                    px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border
                    ${language === lang
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-white/10 bg-surface text-muted hover:text-white hover:border-white/20'
                    }
                  `}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="mt-12">
          <button
            disabled={!file}
            className={`
              w-full py-4 rounded-xl text-lg font-semibold transition-all duration-200
              ${file
                ? 'bg-accent hover:bg-accent-hover text-white cursor-pointer animate-pulse-glow'
                : 'bg-white/5 text-muted cursor-not-allowed'
              }
            `}
          >
            Spustit analyzu
          </button>
          {!file && (
            <p className="text-center text-muted/60 text-xs mt-3">
              Nejprve nahrajte video soubor
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
