import type { Message } from '../types'
import { MarkdownRenderer } from './MarkdownRenderer'

interface Props {
  message: Message
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end py-1">
        <div className="max-w-[80%] bg-[#efefef] text-gray-900 rounded-3xl px-5 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3 py-1">
      <div className="w-7 h-7 rounded-full bg-gray-400 flex items-center justify-center shrink-0 mt-0.5">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2a1 1 0 0 1 1 1v1h4a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h4V3a1 1 0 0 1 1-1zM7 10a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-7 4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2h-4zM5 19a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1z" />
        </svg>
      </div>
      <div className="flex-1 text-sm text-gray-800 leading-relaxed prose prose-sm max-w-none pt-0.5">
        <MarkdownRenderer content={message.content} />
      </div>
    </div>
  )
}
