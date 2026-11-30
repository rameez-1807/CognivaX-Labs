/**
 * Resolves Supabase URL and publishable/anon key across local `.env.local`
 * and Vercel Supabase integration naming (`NEXT_PUBLIC_SUPA_*`, `NEXT_PUBLIC_SUPABASE_*`, or server vars).
 */
export function getSupabaseEnv(): { url: string; key: string } | null {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPA_URL?.trim() ||
    process.env.SUPABASE_URL?.trim() ||
    ''
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPA_PUBLISHABLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPA_ANON_KEY?.trim() ||
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() ||
    ''

  if (!url || !key) return null
  return { url, key }
}
