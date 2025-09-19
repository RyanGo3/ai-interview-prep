import { NextResponse, type NextRequest } from "next/server"

// 去除对 Supabase 的依赖以确保部署先通过
export async function updateSession(request: NextRequest) {
  return NextResponse.next({ request })
}
