import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  // TODO: Fetch projects for authenticated user from Supabase
  // - Filter by user_id from session
  // - Order by created_at desc

  return NextResponse.json({
    projects: [
      {
        id: "placeholder-uuid",
        title: "Untitled Project",
        status: "uploading",
        preset: "default",
        raw_video_url: null,
        final_video_url: null,
        created_at: new Date().toISOString(),
      },
    ],
  });
}

export async function POST(request: NextRequest) {
  const { title, preset } = (await request.json()) as {
    title: string;
    preset: string;
  };

  // TODO: Create project in Supabase
  // 1. Get authenticated user from session
  // 2. Check credits balance
  // 3. Insert into projects table with status 'uploading'
  // 4. Return created project

  return NextResponse.json({
    success: true,
    project: {
      id: "placeholder-uuid",
      title: title || "Untitled Project",
      status: "uploading",
      preset: preset || "default",
      created_at: new Date().toISOString(),
    },
  });
}
