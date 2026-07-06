'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { SystemPrompt } from './SystemPrompt'

export function ChatInterface() {
  const [input, setInput] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [showSystemPrompt, setShowSystemPrompt] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const systemPromptRef = useRef('')

  const updateSystemPrompt = useCallback((value: string) => {
    systemPromptRef.current = value
    setSystemPrompt(value)
  }, [])

  const {
    messages,
    sendMessage,
    status,
    stop,
    error,
    clearError,
    regenerate,
  } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat',
      prepareSendMessagesRequest({ body, ...rest }) {
        return {
          ...rest,
          body: { ...body, systemPrompt: systemPromptRef.current },
        }
      },
    }),
  })

  const isLoading = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const onSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!input.trim() || isLoading) return
      sendMessage({ text: input.trim() })
      setInput('')
    },
    [input, isLoading, sendMessage]
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="font-semibold text-sm text-gray-900 dark:text-gray-100">AI Chat Assistant</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {isLoading ? '正在回复...' : 'DeepSeek · 在线'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSystemPrompt(!showSystemPrompt)}
            className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
              systemPrompt
                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            系统提示
          </button>
          {isLoading && (
            <button
              onClick={() => stop?.()}
              className="px-3 py-1.5 text-xs rounded-lg bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 hover:bg-red-200"
            >
              停止
            </button>
          )}
        </div>
      </header>

      {/* System Prompt Editor */}
      {showSystemPrompt && (
        <SystemPrompt
          value={systemPrompt}
          onChange={updateSystemPrompt}
          onClose={() => setShowSystemPrompt(false)}
        />
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
              AI 聊天助手
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
              支持流式输出、多轮对话、Markdown 渲染。基于 DeepSeek 大模型驱动。
            </p>
            <div className="flex flex-wrap gap-2 mt-6 justify-center">
              {['介绍一下你自己', '用 Python 写一个快速排序', '解释什么是 AI Agent', '帮我翻译一段英文'].map((hint) => (
                <button
                  key={hint}
                  onClick={() => sendMessage({ text: hint })}
                  className="px-3 py-1.5 text-xs rounded-full border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  {hint}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex items-center gap-2 text-gray-400 text-sm px-1 py-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            {error && (
              <div className="flex items-center justify-center gap-2 p-4 my-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <span className="text-sm text-red-600 dark:text-red-400">
                  出错了：{error.message}
                </span>
                <button onClick={() => clearError?.()} className="text-sm text-red-600 dark:text-red-400 underline hover:no-underline">
                  清除
                </button>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input */}
      <ChatInput
        input={input}
        onChange={setInput}
        onSubmit={onSubmit}
        isLoading={isLoading}
      />
    </div>
  )
}
