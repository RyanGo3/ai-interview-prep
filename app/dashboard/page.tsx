export const dynamic = "force-dynamic"
export const revalidate = 0

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Target, TrendingUp, Plus } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  // When Supabase is stubbed or unauthenticated, don't redirect; show guest view
  if (error || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">欢迎来到 AI 面试助手</h1>
            <p className="text-slate-600">登录后即可开始模拟面试并查看你的面试记录。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">总面试次数</CardTitle>
                <Target className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-slate-600">本月进行的面试</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均时长</CardTitle>
                <Clock className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">—</div>
                <p className="text-xs text-slate-600">每次面试平均时长</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">进步指数</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">—</div>
                <p className="text-xs text-slate-600">相比上周的表现</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-blue-600" />
                  开始新面试
                </CardTitle>
                <CardDescription>选择面试类型，开始你的AI模拟面试</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/auth/login">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">登录后开始</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>最近面试记录</CardTitle>
                <CardDescription>登录后可查看你最近的面试表现和反馈</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-slate-500">
                  <p>还没有面试记录</p>
                  <p className="text-sm">登录后即可开始你的第一次模拟面试！</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Get user profile and recent interviews
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: recentInterviews } = await supabase
    .from("interview_history")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">欢迎回来，{profile?.full_name || user.email}</h1>
          <p className="text-slate-600">准备好开始你的下一次模拟面试了吗？</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">总面试次数</CardTitle>
              <Target className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{recentInterviews?.length || 0}</div>
              <p className="text-xs text-slate-600">本月进行的面试</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">平均时长</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">25分钟</div>
              <p className="text-xs text-slate-600">每次面试平均时长</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">进步指数</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12%</div>
              <p className="text-xs text-slate-600">相比上周的表现</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                开始新面试
              </CardTitle>
              <CardDescription>选择面试类型，开始你的AI模拟面试</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/interview/start">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">开始技术面试</Button>
              </Link>
              <Link href="/interview/start?type=behavioral">
                <Button variant="outline" className="w-full bg-transparent">
                  开始行为面试
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>最近面试记录</CardTitle>
              <CardDescription>查看你最近的面试表现和反馈</CardDescription>
            </CardHeader>
            <CardContent>
              {recentInterviews && recentInterviews.length > 0 ? (
                <div className="space-y-3">
                  {recentInterviews.map((interview) => (
                    <div key={interview.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{interview.position || "软件工程师"}</p>
                        <p className="text-xs text-slate-600">
                          {new Date(interview.created_at).toLocaleDateString("zh-CN")}
                        </p>
                      </div>
                      <Badge variant="secondary">{interview.difficulty || "中等"}</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <p>还没有面试记录</p>
                  <p className="text-sm">开始你的第一次模拟面试吧！</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
