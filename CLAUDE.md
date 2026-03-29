# NODDIT — AI Reels Production Platform

## What is Noddit?

Noddit is an AI-powered Reels production platform that eliminates video editing while preserving creative control. Users upload raw footage, AI analyzes and proposes cuts, effects, captions, and overlays — the user approves or rejects each decision. The final Reel is assembled and published automatically.

**Tagline:** No edit. Just approve.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** Supabase (PostgreSQL) with RLS
- **Auth:** Google OAuth via Supabase
- **Payments:** Stripe (credit-based subscription)
- **AI — Moments + Captions:** Claude Haiku (`claude-haiku-4-5-20251001`)
- **AI — Transcription:** OpenAI Whisper API (word-level timestamps)
- **AI — Effects:** Replicate API (backgrounds, greenscreen, animations)
- **Video Processing:** Python + ffmpeg + Pillow (external worker, NOT on Vercel)
- **Email:** Resend
- **Publish:** Instagram Graph API
- **Hosting:** Vercel (frontend + API routes)
- **Video Worker:** Railway or Fly.io (ffmpeg processing)

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # ESLint
```

## Project Structure

```
src/app/
  page.tsx                          # Landing page
  login/page.tsx                    # Google OAuth login
  dashboard/page.tsx                # Project list + new project CTA
  project/
    new/page.tsx                    # Upload + preset selection
    [id]/
      moments/page.tsx              # Moment approval screen
      effects/page.tsx              # Per-second effects approval (CORE SCREEN)
      publish/page.tsx              # Final review + publish
  pricing/page.tsx                  # Subscription plans
  api/
    auth/callback/route.ts          # OAuth callback
    analyze/route.ts                # Trigger Whisper + Claude analysis
    process/route.ts                # Trigger ffmpeg pipeline (calls worker)
    publish/route.ts                # Instagram Graph API publish
    stripe/
      checkout/route.ts             # Create checkout session
      webhook/route.ts              # Stripe webhook
      portal/route.ts               # Customer portal
    projects/route.ts               # CRUD projects
    credits/route.ts                # Check/deduct credits
src/components/
  VideoPlayer.tsx                   # Custom video player with timeline
  MomentCard.tsx                    # Moment preview with YES/NO/TRIM
  EffectApproval.tsx                # Per-second effect approval UI
  TimelineBar.tsx                   # Visual timeline with segments
  UploadZone.tsx                    # Drag & drop upload
  PresetSelector.tsx                # Style preset picker
  CreditBadge.tsx                   # Credits remaining display
  ReelPreview.tsx                   # 9:16 Reel preview player
src/lib/
  supabase.ts                       # Supabase client (browser)
  supabase-admin.ts                 # Supabase admin client (server)
  stripe.ts                         # Stripe client
  whisper.ts                        # OpenAI Whisper helper
  claude.ts                         # Claude API helper
  replicate.ts                      # Replicate API helper
  instagram.ts                      # Instagram Graph API helper
  types.ts                          # TypeScript types
```

## Database Schema (Supabase)

```sql
-- Users (extends Supabase auth.users)
create table users (
  id uuid references auth.users primary key,
  email text not null,
  credits integer default 3,
  plan text default 'free',
  instagram_token text,
  created_at timestamptz default now()
);

-- Projects
create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  title text,
  status text default 'uploading',
  -- status: uploading | analyzing | moments_review | effects_review | processing | ready | published
  raw_video_url text,
  final_video_url text,
  transcript jsonb,
  preset text default 'default',
  created_at timestamptz default now()
);

-- Moments (AI-proposed video segments)
create table moments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  start_ts float not null,
  end_ts float not null,
  label text, -- hook, twist, CTA, highlight
  approved boolean,
  sort_order integer,
  created_at timestamptz default now()
);

-- Effects (per-second AI-proposed effects)
create table effects (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  timestamp float not null,
  type text not null, -- greenscreen, text_overlay, animation, filter
  config jsonb, -- effect-specific config (color, text, style, etc.)
  preview_url text, -- thumbnail preview of the effect
  approved boolean,
  created_at timestamptz default now()
);

-- Publications
create table publications (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  ig_post_id text,
  caption text,
  hashtags text[],
  scheduled_at timestamptz,
  published_at timestamptz,
  created_at timestamptz default now()
);
```

## RLS Policies

Every table must have RLS enabled. Users can only see/modify their own data.

## Core User Flow (10 steps)

1. **Upload** — User drops raw video (MP4/MOV, max 10min, max 500MB)
2. **Whisper** — OpenAI Whisper transcribes with word-level timestamps (Auto)
3. **Claude Moments** — Claude Haiku reads transcript, identifies 3-5 strongest moments (Auto)
4. **Approve Moments** — User previews each moment, approves/rejects/reorders (You approve)
5. **ffmpeg Cut** — Pipeline cuts approved moments, crops to 9:16, adds music (Auto)
6. **AI Effects** — Replicate proposes effects per second: greenscreen, text, animation (Auto proposes)
7. **Approve Effects** — User sees each effect on exact second, clicks YES/NO/CHANGE (You approve — CORE UX)
8. **Assemble** — Pillow + ffmpeg composites all approved elements (Auto)
9. **Caption** — Claude generates CZ/SK caption + hashtags (Auto)
10. **Publish** — Instagram Graph API or download MP4 (Auto/Manual)

## Pricing

| Plan | Price | Credits | Reels/mo |
|------|-------|---------|----------|
| Free | €0 | 3 credits | ~3 Reels |
| Starter | €9.99/mo | 10 credits | ~10 Reels |
| Creator | €24.99/mo | 40 credits | ~40 Reels |
| Business | €59.99/mo | 120 credits | ~120 Reels |

- 1 credit = 1 Reel (up to 60 seconds, any complexity)
- Extra credits: €1.50/credit
- Unused credits roll over (max 2 months)
- Free tier: 3 credits on signup, no CC required
- Credits deducted on final render (step 8), not on upload

## Design System

- Background: #0a0a0a
- Surface: #141414
- Accent: #ff4d1a (orange)
- Text: white (#fff) / gray (#888)
- Font: System font stack, bold headings
- Dark theme only

## Video Processing — IMPORTANT

ffmpeg and Pillow CANNOT run on Vercel (60s timeout, no binary support).
Video processing must run on an external worker:

1. Vercel API route receives request → writes job to Supabase `projects` table
2. External worker (Railway/Fly.io) polls or listens for new jobs
3. Worker runs ffmpeg + Pillow processing
4. Worker uploads result to Supabase Storage
5. Worker updates `projects.status` and `projects.final_video_url`
6. Frontend polls project status or uses Supabase Realtime

## Build Phases

### Phase 1 — MVP (Week 1-2)
1. Auth + dashboard shell
2. Upload + Supabase storage
3. Whisper transcription API route
4. Claude moment detection
5. Moment approval UI
6. ffmpeg cut + crop pipeline (worker)

### Phase 2 — Core UX (Week 3)
7. Effects proposal + per-second approval UI
8. Pillow overlay assembly
9. Stripe paywall + credit system
10. Czech/Slovak caption generation

### Phase 3 — Launch (Week 4)
11. Instagram Graph API publish
12. Scheduling (peak hours CZ/SK)
13. Style presets
14. Resend email notifications
15. Deploy to Vercel + custom domain

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
ANTHROPIC_API_KEY=
OPENAI_API_KEY=
REPLICATE_API_TOKEN=
INSTAGRAM_APP_ID=
INSTAGRAM_APP_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=
WORKER_API_URL=
WORKER_API_KEY=
```

## Rules for Claude Code

1. **Always use TypeScript** — never create plain `.js` files
2. **RLS on every table** — users see only own data
3. **Use Claude Haiku** for all AI routes — cost efficiency
4. **Never add npm packages** without asking — bundle size matters
5. **Never modify Stripe webhook** without notifying user
6. **Dark theme only** — accent color #ff4d1a (orange)
7. **Mobile-first** — all screens must work on mobile
8. **Credits check before processing** — never process without credits
9. **Video processing on worker only** — never run ffmpeg on Vercel
10. **Never delete user data** without confirmation
11. **Never commit .env files**
12. **Never deduct credits** before final render is complete
