import { createBrowserClient } from "@supabase/ssr"

// 浏览器侧彻底使用 stub，确保无需 @supabase/ssr 与环境变量即可运行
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

export function createClient() {
  return createSupabaseStub()
}

function isDisabled() {
  const flag = (process.env.NEXT_PUBLIC_DISABLE_SUPABASE || "").toLowerCase()
  return flag === "true" || flag === "1" || flag === "yes"
}

export function createClient() {
  // If explicitly disabled, always return a stub
  if (isDisabled()) return createSupabaseStub()

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Fallback to stub when envs are missing/placeholder/invalid
  if (
    !supabaseUrl ||
    !supabaseKey ||
    supabaseUrl === "your_supabase_project_url" ||
    supabaseKey === "your_supabase_anon_key" ||
    !supabaseUrl.startsWith("http")
  ) {
    return createSupabaseStub()
  }

  return createBrowserClient(supabaseUrl, supabaseKey)
}
