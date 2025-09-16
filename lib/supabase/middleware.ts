import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  // Temporarily bypass auth/session refresh during deployment to avoid creating any Supabase client
  return NextResponse.next({ request })
}
