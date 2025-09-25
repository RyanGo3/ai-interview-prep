import { NextResponse, type NextRequest } from "next/server"
import { createServerClient } from "@supabase/ssr"

function isDisabled() {
  const flag = (process.env.NEXT_PUBLIC_DISABLE_SUPABASE || "").toLowerCase()
  return flag === "true" || flag === "1" || flag === "yes"
}

export async function updateSession(request: NextRequest) {
  // 当显式禁用或环境变量不合法时，直接放行
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (
    isDisabled() ||
    !supabaseUrl ||
    !supabaseKey ||
    supabaseUrl === "your_supabase_project_url" ||
    supabaseKey === "your_supabase_anon_key" ||
    !supabaseUrl.startsWith("http")
  ) {
    return NextResponse.next({ request })
  }

  const response = NextResponse.next({ request })

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      get(name) {
        return request.cookies.get(name)?.value
      },
      set(name, value, options) {
        response.cookies.set(name, value, options)
      },
      remove(name, options) {
        response.cookies.set(name, "", options)
      },
    },
  })

  // 触发刷新，确保 OAuth 重定向后会话写入到响应 cookie 中
  await supabase.auth.getUser()

  return response
}
