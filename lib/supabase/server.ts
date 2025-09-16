import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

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
  // Temporarily disable Supabase server client creation during deployment.
  // Always return a safe stub so that pages can render without database.
  return createSupabaseStub()
}

export { createServerClient }
