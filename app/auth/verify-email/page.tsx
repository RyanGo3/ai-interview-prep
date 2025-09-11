import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail } from "lucide-react"

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">验证您的邮箱</CardTitle>
            <CardDescription className="text-gray-600">我们已向您的邮箱发送了验证链接</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              请检查您的邮箱并点击验证链接来激活您的账户。验证后您就可以开始使用AI面试官了。
            </p>
            <p className="text-xs text-gray-500">没有收到邮件？请检查垃圾邮件文件夹</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
