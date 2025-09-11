import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Brain, Target, BarChart3, FileText, Zap, Users, Star } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">AI面试官</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-foreground">
                登录
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">开始使用</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="text-white py-20"
        style={{
          background: "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
          color: "white",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <Badge
            className="mb-6 border-white/30"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.2)", color: "white" }}
          >
            AI驱动的面试准备工具
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance" style={{ color: "white" }}>
            用AI模拟面试
            <br />
            <span style={{ color: "#60a5fa" }}>提升求职成功率</span>
          </h1>
          <p
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-pretty"
            style={{ color: "rgba(255, 255, 255, 0.9)" }}
          >
            通过智能AI面试官进行真实模拟面试，获得专业反馈，掌握面试技巧，让您在真实面试中脱颖而出
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8 py-3" style={{ backgroundColor: "white", color: "#2563eb" }}>
                免费开始面试
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-3 bg-transparent"
              style={{
                borderColor: "white",
                color: "white",
                backgroundColor: "transparent",
                borderWidth: "1px",
              }}
            >
              观看演示
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">为什么选择AI面试官？</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              结合最新AI技术，为您提供最真实、最有效的面试准备体验
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">智能问题生成</CardTitle>
                <CardDescription>根据职位和行业自动生成相关面试问题，覆盖技术、行为和情景面试</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">实时AI反馈</CardTitle>
                <CardDescription>AI分析您的回答质量、语言表达和逻辑结构，提供详细改进建议</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <FileText className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">简历智能分析</CardTitle>
                <CardDescription>上传简历获得专业分析，识别亮点和改进空间，匹配最佳职位</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">多种面试模式</CardTitle>
                <CardDescription>支持技术面试、行为面试、压力面试等多种模式，全面提升面试能力</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">面试历史追踪</CardTitle>
                <CardDescription>记录每次面试表现，追踪进步轨迹，持续优化面试技巧</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Star className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">个性化建议</CardTitle>
                <CardDescription>基于您的表现和目标职位，提供个性化的学习路径和改进计划</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">选择适合您的计划</h2>
            <p className="text-xl text-muted-foreground">从免费体验开始，升级Pro版本解锁全部功能</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <Card className="border-2 border-border">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">免费版</CardTitle>
                <div className="text-4xl font-bold text-foreground">¥0</div>
                <CardDescription>适合初次体验的用户</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>每月3次模拟面试</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>基础问题生成</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>简单反馈报告</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>面试历史记录</span>
                  </div>
                </div>
                <Link href="/auth/signup" className="block">
                  <Button className="w-full mt-6 bg-transparent" variant="outline">
                    免费开始
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-2 border-primary shadow-lg relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                推荐
              </Badge>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Pro版</CardTitle>
                <div className="text-4xl font-bold text-primary">¥99</div>
                <CardDescription>每月 - 专业求职者的选择</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>无限次模拟面试</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>高级AI问题生成</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>详细AI回答分析</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>简历智能分析</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>个性化改进建议</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>优先客服支持</span>
                  </div>
                </div>
                <Link href="/auth/signup" className="block">
                  <Button className="w-full mt-6 bg-primary hover:bg-primary/90">升级Pro版</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-white" style={{ backgroundColor: "#2563eb", color: "white" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "white" }}>
            准备好开始您的面试准备之旅了吗？
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: "rgba(255, 255, 255, 0.9)" }}>
            加入数千名成功求职者的行列，用AI面试官提升您的面试技能
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="text-lg px-8 py-3" style={{ backgroundColor: "white", color: "#2563eb" }}>
              立即免费开始
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Brain className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">AI面试官</span>
            </div>
            <div className="text-sm text-muted-foreground">© 2024 AI面试官. 保留所有权利.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
