"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Play } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function InterviewStartPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    position: "",
    company: "",
    difficulty: "",
    interviewType: "technical",
    experience: "",
    focusAreas: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Store interview parameters and redirect to interview session
    const params = new URLSearchParams(formData)
    router.push(`/interview/session?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <Link href="/dashboard" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回仪表板
            </Link>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">设置你的面试</h1>
            <p className="text-slate-600">告诉我们一些信息，我们将为你定制专属的面试体验</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-blue-600" />
                面试配置
              </CardTitle>
              <CardDescription>填写以下信息，AI将根据你的需求生成相关问题</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="position">目标职位</Label>
                    <Input
                      id="position"
                      placeholder="例如：前端工程师、产品经理"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">目标公司</Label>
                    <Input
                      id="company"
                      placeholder="例如：阿里巴巴、腾讯"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">面试难度</Label>
                    <Select
                      value={formData.difficulty}
                      onValueChange={(value) => setFormData({ ...formData, difficulty: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="选择难度等级" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="junior">初级 (0-2年经验)</SelectItem>
                        <SelectItem value="mid">中级 (2-5年经验)</SelectItem>
                        <SelectItem value="senior">高级 (5+年经验)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interviewType">面试类型</Label>
                    <Select
                      value={formData.interviewType}
                      onValueChange={(value) => setFormData({ ...formData, interviewType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="选择面试类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technical">技术面试</SelectItem>
                        <SelectItem value="behavioral">行为面试</SelectItem>
                        <SelectItem value="system-design">系统设计</SelectItem>
                        <SelectItem value="mixed">综合面试</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">工作经验描述</Label>
                  <Textarea
                    id="experience"
                    placeholder="简要描述你的工作经验、技能栈和项目经历..."
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="focusAreas">重点关注领域</Label>
                  <Textarea
                    id="focusAreas"
                    placeholder="你希望重点练习哪些方面？例如：算法、系统设计、项目经验等..."
                    value={formData.focusAreas}
                    onChange={(e) => setFormData({ ...formData, focusAreas: e.target.value })}
                    rows={2}
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  开始面试
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
