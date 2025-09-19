import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

// 彻底使用 stub，避免在构建/运行时读取真实环境变量
function createSupabaseStub() {
  return {
    auth: {
      async getUser() {
        return { data: { user: null }, error: null } as const
      },
      async signUp() {
        return { data: null, error: null } as const
      },
      async signInWithPassword() {
        return { data: null, error: null } as const
      },
      async signOut() {
        return { error: null } as const
      },
    },
    from() {
      return {
        select() {
          return {
            eq() {
              return {
                order() {
                  return {
                    async limit() {
                      return { data: [], error: null } as const
                    },
                  }
                },
                async single() {
                  return { data: null, error: null } as const
                },
              }
            },
          }
        },
      }
    },
  } as any
}

export async function createClient() {
  // 始终返回 stub，后续再恢复真实 Supabase
  return createSupabaseStub()
}

function isDisabled() {
  const flag = (process.env.NEXT_PUBLIC_DISABLE_SUPABASE || "").toLowerCase()
  return flag === "true" || flag === "1" || flag === "yes"
}

export async function createClient() {
  // If explicitly disabled, always return a stub
  if (isDisabled()) return createSupabaseStub()

  const cookieStore = await cookies()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // If envs are missing/placeholder/invalid, fall back to stub (safe for deploy)
  if (
    !supabaseUrl ||
    !supabaseKey ||
    supabaseUrl === "your_supabase_project_url" ||
    supabaseKey === "your_supabase_anon_key" ||
    !supabaseUrl.startsWith("http")
  ) {
    return createSupabaseStub()
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // The "setAll" method was called from a Server Component.
          // This can be ignored if you have middleware refreshing
          // user sessions.
        }
      },
    },
  })
}

export { createServerClient }
