import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Chat Assistant - 智能对话助手',
  description: '基于 DeepSeek 大模型的 AI 聊天助手，支持流式输出、多轮对话、Markdown 渲染',
  keywords: ['AI', 'Chat', 'DeepSeek', 'Next.js', 'Agent'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="h-full antialiased">{children}</body>
    </html>
  )
}
