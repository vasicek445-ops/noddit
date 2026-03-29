import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { project_id } = (await request.json()) as { project_id: string };

  if (!project_id) {
    return NextResponse.json(
      { error: "project_id is required" },
      { status: 400 }
    );
  }

  // TODO: Processing pipeline
  // 1. Fetch approved moments + effects from DB
  // 2. Send to external worker (Railway/Fly.io) via WORKER_API_URL
  // 3. Worker runs ffmpeg pipeline (cut, crop 9:16, overlay effects, add music)
  // 4. Worker uploads final video to Supabase Storage
  // 5. Update project status to 'ready' and set final_video_url

  return NextResponse.json({
    success: true,
    project_id,
    status: "processing",
  });
}
