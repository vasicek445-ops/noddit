// ============================================================
// Noddit — TypeScript Types
// ============================================================

// --- Union types ---

export type ProjectStatus =
  | 'uploading'
  | 'analyzing'
  | 'moments_review'
  | 'effects_review'
  | 'processing'
  | 'ready'
  | 'published';

export type EffectType =
  | 'greenscreen'
  | 'text_overlay'
  | 'animation'
  | 'filter';

export type MomentLabel =
  | 'hook'
  | 'twist'
  | 'cta'
  | 'highlight';

export type Plan =
  | 'free'
  | 'starter'
  | 'creator'
  | 'business';

// --- Data types ---

export interface TranscriptSegment {
  word: string;
  start: number;
  end: number;
}

export interface User {
  id: string;
  email: string;
  credits: number;
  plan: Plan;
  instagram_token: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string | null;
  status: ProjectStatus;
  raw_video_url: string | null;
  final_video_url: string | null;
  transcript: TranscriptSegment[] | null;
  preset: string;
  created_at: string;
}

export interface Moment {
  id: string;
  project_id: string;
  start_ts: number;
  end_ts: number;
  label: MomentLabel;
  approved: boolean | null;
  sort_order: number | null;
  created_at: string;
}

export interface Effect {
  id: string;
  project_id: string;
  timestamp: number;
  type: EffectType;
  config: Record<string, unknown> | null;
  preview_url: string | null;
  approved: boolean | null;
  created_at: string;
}

export interface Publication {
  id: string;
  project_id: string;
  ig_post_id: string | null;
  caption: string | null;
  hashtags: string[] | null;
  scheduled_at: string | null;
  published_at: string | null;
  created_at: string;
}
