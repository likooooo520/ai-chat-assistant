import { streamText, convertToModelMessages } from 'ai'
import { deepseek } from '@ai-sdk/deepseek'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { messages, systemPrompt } = body

    // 转换 UIMessage 格式为 ModelMessage 格式
    const modelMessages = await convertToModelMessages(messages ?? [])

    // 注入系统提示
    const allMessages = systemPrompt
      ? [{ role: 'system' as const, content: systemPrompt }, ...modelMessages]
      : modelMessages

    const result = streamText({
      model: deepseek('deepseek-chat'),
      messages: allMessages,
    })

    return result.toTextStreamResponse()
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response(
      JSON.stringify({ error: 'AI 服务不可用，请检查 DEEPSEEK_API_KEY 环境变量是否已配置' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
