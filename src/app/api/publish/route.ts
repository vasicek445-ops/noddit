import { NextRequest, NextResponse } from "next/server";

interface PublishBody {
  project_id: string;
  caption: string;
  hashtags: string[];
  schedule_at?: string;
}

export async function POST(request: NextRequest) {
  const { project_id, caption, hashtags, schedule_at } =
    (await request.json()) as PublishBody;

  if (!project_id) {
    return NextResponse.json(
      { error: "project_id is required" },
      { status: 400 }
    );
  }

  // TODO: Publish pipeline
  // 1. Fetch final video from Supabase Storage (projects.final_video_url)
  // 2. Upload to Instagram via Graph API (using user's instagram_token)
  // 3. Save publication record to publications table (ig_post_id, caption, hashtags, scheduled_at)
  // 4. Update project status to 'published'

  return NextResponse.json({
    success: true,
    project_id,
    caption,
    hashtags,
    schedule_at: schedule_at ?? null,
    status: "published",
  });
}
