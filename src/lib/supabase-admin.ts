import { createClient } from '@supabase/supabase-js';

// Server-side admin client — use in API routes only.
// Bypasses RLS with the service role key.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
