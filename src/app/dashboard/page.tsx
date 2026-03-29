'use client';

import Link from 'next/link';

type ProjectStatus =
  | 'uploading'
  | 'analyzing'
  | 'moments_review'
  | 'effects_review'
  | 'processing'
  | 'ready'
  | 'published';

const STATUS_CONFIG: Record<ProjectStatus, { label: string; bg: string; text: string }> = {
  uploading:      { label: 'Nahrávání',    bg: '#332800', text: '#fbbf24' },
  analyzing:      { label: 'Analýza',      bg: '#0c2d48', text: '#60a5fa' },
  moments_review: { label: 'Momenty',      bg: '#2d1b4e', text: '#a78bfa' },
  effects_review: { label: 'Efekty',       bg: '#331a00', text: '#ff4d1a' },
  processing:     { label: 'Zpracování',   bg: '#0c2d48', text: '#60a5fa' },
  ready:          { label: 'Hotovo',        bg: '#052e16', text: '#4ade80' },
  published:      { label: 'Publikováno',  bg: '#052e16', text: '#4ade80' },
};

// Placeholder projects to show grid structure
const PLACEHOLDER_PROJECTS: {
  id: string;
  title: string;
  status: ProjectStatus;
  date: string;
}[] = [
  { id: '1', title: 'Promo restaurace Bella',    status: 'ready',          date: '28. 3. 2026' },
  { id: '2', title: 'Behind the scenes studio',  status: 'effects_review', date: '27. 3. 2026' },
  { id: '3', title: 'Nový produkt launch',        status: 'analyzing',      date: '26. 3. 2026' },
  { id: '4', title: 'Testimonial klient #12',    status: 'published',      date: '25. 3. 2026' },
];

function StatusBadge({ status }: { status: ProjectStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{ backgroundColor: config.bg, color: config.text }}
    >
      {config.label}
    </span>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof PLACEHOLDER_PROJECTS)[number];
}) {
  return (
    <Link
      href={`/project/${project.id}`}
      className="group block rounded-xl overflow-hidden transition-all hover:ring-1"
      style={{ backgroundColor: '#141414', borderColor: '#2a2a2a' }}
    >
      {/* Thumbnail placeholder */}
      <div
        className="aspect-video w-full flex items-center justify-center"
        style={{ backgroundColor: '#1a1a1a' }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#333"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <path d="m10 8 6 4-6 4V8Z" fill="#333" />
        </svg>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-white truncate group-hover:text-[#ff4d1a] transition-colors">
          {project.title}
        </h3>
        <div className="flex items-center justify-between mt-2">
          <StatusBadge status={project.status} />
          <span className="text-xs" style={{ color: '#666' }}>
            {project.date}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  // Toggle this to show empty state vs placeholder grid
  const hasProjects = true;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Projekty</h1>
          <p className="text-sm mt-1" style={{ color: '#888' }}>
            Vaše Reels projekty
          </p>
        </div>

        <Link
          href="/project/new"
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          style={{ backgroundColor: '#ff4d1a' }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nový projekt
        </Link>
      </div>

      {hasProjects ? (
        /* Project Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {PLACEHOLDER_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-24">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
            style={{ backgroundColor: '#141414' }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#444"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="2" />
              <path d="m10 8 6 4-6 4V8Z" fill="#444" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">
            Zatím nemáte žádné projekty
          </h2>
          <p className="text-sm mb-6" style={{ color: '#888' }}>
            Nahrajte své první video a nechte AI vytvořit Reel.
          </p>
          <Link
            href="/project/new"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
            style={{ backgroundColor: '#ff4d1a' }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Vytvořit první projekt
          </Link>
        </div>
      )}

      {/* Status Legend */}
      <div className="mt-12 pt-8" style={{ borderTop: '1px solid #1e1e1e' }}>
        <p className="text-xs font-medium mb-3" style={{ color: '#666' }}>
          Stavy projektů
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(STATUS_CONFIG) as ProjectStatus[]).map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </div>
      </div>
    </div>
  );
}
