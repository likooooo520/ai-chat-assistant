'use client'

interface Props {
  value: string
  onChange: (value: string) => void
  onClose: () => void
}

const PRESETS = [
  { label: '通用助手', prompt: '你是一个有帮助的AI助手，用中文回答用户问题。回答应简洁、准确、友好。' },
  { label: '代码专家', prompt: '你是一个资深软件工程师。回答编程问题时，提供清晰的代码示例和解释。使用 TypeScript/Python/Java 优先。' },
  { label: '翻译官', prompt: '你是一个专业翻译。用户输入中文翻译成英文，输入英文翻译成中文。只输出翻译结果。' },
  { label: 'AI Agent 专家', prompt: '你是一个AI Agent开发专家。精通 LangChain、LangGraph、MCP协议、RAG架构。帮助用户理解和构建AI Agent系统。' },
]

export function SystemPrompt({ value, onChange, onClose }: Props) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 px-4 py-3">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            系统提示词
          </span>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex gap-2 mb-2 flex-wrap">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              onClick={() => onChange(preset.prompt)}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                value === preset.prompt
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 ring-1 ring-purple-300'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {preset.label}
            </button>
          ))}
          {value && (
            <button
              onClick={() => onChange('')}
              className="px-2.5 py-1 text-xs rounded-md bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
            >
              清除
            </button>
          )}
        </div>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="自定义系统提示词，设定 AI 的角色和行为..."
          rows={2}
          className="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-purple-500 text-gray-900 dark:text-gray-100 placeholder-gray-400"
        />
      </div>
    </div>
  )
}
