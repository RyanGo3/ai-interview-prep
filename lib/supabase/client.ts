import { createBrowserClient } from "@supabase/ssr"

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
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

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
