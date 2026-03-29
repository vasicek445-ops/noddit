import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { project_id } = (await request.json()) as { project_id: string };

  if (!project_id) {
    return NextResponse.json(
      { error: "project_id is required" },
      { status: 400 }
    );
  }

  // TODO: Analyze pipeline
  // 1. Fetch raw video from Supabase Storage
  // 2. Send to Whisper API for transcription with word-level timestamps
  // 3. Send transcript to Claude for moment detection (3-5 strongest moments)
  // 4. Save moments to DB (moments table)
  // 5. Update project status to 'moments_review'

  return NextResponse.json({
    success: true,
    project_id,
    status: "moments_review",
    moments: [],
  });
}
