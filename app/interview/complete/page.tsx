import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, TrendingUp, Home, RotateCcw } from "lucide-react"
import Link from "next/link"

export default function InterviewCompletePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">面试完成！</h1>
            <p className="text-slate-600">恭喜你完成了这次模拟面试，以下是你的表现总结</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="text-center">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <CardTitle className="text-lg">面试时长</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-bold text-slate-900">25分钟</div>
                <p className="text-sm text-slate-600">标准面试时长</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <CardTitle className="text-lg">完成度</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-2xl font-bold text-slate-900">100%</div>
                <p className="text-sm text-slate-600">所有问题已回答</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CheckCircle className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <CardTitle className="text-lg">整体评价</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <Badge className="bg-green-100 text-green-800 text-sm">表现良好</Badge>
                <p className="text-sm text-slate-600 mt-1">继续保持</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>面试反馈</CardTitle>
              <CardDescription>基于你的回答，我们为你提供以下建议</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">表现优秀的方面</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• 回答问题思路清晰，逻辑性强</li>
                  <li>• 能够结合具体例子说明观点</li>
                  <li>• 展现了良好的技术基础</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">可以改进的地方</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 可以更多地展示项目经验和实际应用</li>
                  <li>• 在回答技术问题时可以更深入一些</li>
                  <li>• 建议多练习系统设计相关问题</li>
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-medium text-purple-800 mb-2">学习建议</h4>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• 深入学习算法和数据结构</li>
                  <li>• 多做一些系统设计的练习</li>
                  <li>• 关注最新的技术趋势和最佳实践</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Home className="h-4 w-4" />
                返回仪表板
              </Button>
            </Link>
            <Link href="/interview/start">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                再来一次面试
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
