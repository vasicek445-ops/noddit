import { NextResponse } from "next/server";

export async function GET() {
  // TODO: Fetch credits for authenticated user from Supabase
  // 1. Get user from session
  // 2. Query users table for credits and plan
  // 3. Return current balance

  return NextResponse.json({
    credits: 3,
    plan: "free",
  });
}
