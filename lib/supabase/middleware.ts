import { NextResponse, type NextRequest } from "next/server"

function isDisabled() {
  const flag = (process.env.NEXT_PUBLIC_DISABLE_SUPABASE || "").toLowerCase()
  return flag === "true" || flag === "1" || flag === "yes"
}

export async function updateSession(request: NextRequest) {
  // When disabled or env invalid, just bypass auth/session refresh
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const envInvalid =
    !supabaseUrl ||
    !supabaseKey ||
    supabaseUrl === "your_supabase_project_url" ||
    supabaseKey === "your_supabase_anon_key" ||
    !supabaseUrl.startsWith("http")

  if (isDisabled() || envInvalid) {
    return NextResponse.next({ request })
  }

  // For now, still bypass to avoid creating Supabase client in middleware (optional optimization)
  return NextResponse.next({ request })
}
