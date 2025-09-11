"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Clock, Mic, MicOff, Send, SkipForward } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"

// Mock questions for demonstration
const mockQuestions = {
  technical: [
    "请解释一下JavaScript中的闭包概念，并给出一个实际应用的例子。",
    "如何优化React应用的性能？请列举几种常用的方法。",
    "请描述一下HTTP和HTTPS的区别，以及HTTPS的工作原理。",
    "什么是数据库索引？它是如何提高查询性能的？",
    "请解释一下RESTful API的设计原则。",
  ],
  behavioral: [
    "请描述一次你在工作中遇到的最大挑战，以及你是如何解决的。",
    "当你与团队成员意见不一致时，你通常如何处理？",
    "请举例说明你如何在紧迫的截止日期下完成项目。",
    "描述一次你主动学习新技术或技能的经历。",
    "你如何处理工作中的压力和挫折？",
  ],
}

export default function InterviewSessionPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [questions, setQuestions] = useState<string[]>([])

  const interviewType = searchParams.get("interviewType") || "technical"
  const position = searchParams.get("position") || "软件工程师"
  const difficulty = searchParams.get("difficulty") || "mid"

  useEffect(() => {
    // Generate questions based on interview parameters
    const questionSet = mockQuestions[interviewType as keyof typeof mockQuestions] || mockQuestions.technical
    setQuestions(questionSet)
  }, [interviewType])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setAnswer("")
    } else {
      // Interview completed
      router.push("/interview/complete")
    }
  }

  const handleSubmitAnswer = () => {
    // Here you would save the answer to the database
    console.log("[v0] Answer submitted:", answer)
    handleNextQuestion()
  }

  if (questions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">加载中...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{position} 面试进行中</h1>
                <p className="text-slate-600">
                  问题 {currentQuestion + 1} / {questions.length}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTime(timeElapsed)}
                </Badge>
                <Badge variant="outline">
                  {difficulty === "junior" ? "初级" : difficulty === "mid" ? "中级" : "高级"}
                </Badge>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Question Card */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">面试问题</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <p className="text-slate-800 text-lg leading-relaxed">{questions[currentQuestion]}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-slate-700">你的回答</label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsRecording(!isRecording)}
                        className={isRecording ? "text-red-600 border-red-200" : ""}
                      >
                        {isRecording ? <MicOff className="h-4 w-4 mr-1" /> : <Mic className="h-4 w-4 mr-1" />}
                        {isRecording ? "停止录音" : "开始录音"}
                      </Button>
                    </div>

                    <Textarea
                      placeholder="在这里输入你的回答，或者使用语音录入..."
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      rows={8}
                      className="resize-none"
                    />

                    <div className="flex gap-3">
                      <Button
                        onClick={handleSubmitAnswer}
                        disabled={!answer.trim()}
                        className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        提交回答
                      </Button>
                      <Button variant="outline" onClick={handleNextQuestion}>
                        <SkipForward className="h-4 w-4 mr-2" />
                        跳过
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">面试提示</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p>• 保持冷静，仔细思考后再回答</p>
                  <p>• 可以要求澄清问题的细节</p>
                  <p>• 用具体的例子来支持你的观点</p>
                  <p>• 展示你的思考过程</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">问题列表</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={`p-2 rounded text-sm ${
                          index === currentQuestion
                            ? "bg-blue-100 text-blue-800 font-medium"
                            : index < currentQuestion
                              ? "bg-green-100 text-green-800"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        问题 {index + 1}
                        {index < currentQuestion && " ✓"}
                        {index === currentQuestion && " (当前)"}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
