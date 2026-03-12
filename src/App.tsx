import { useState } from 'react'
import type { Message, Conversation } from './types'
import { loadMessages, saveMessages, clearMessages, loadConversations, saveConversation, deleteConversation } from './storage'
import { streamMessage } from './api'
import { Sidebar } from './components/Sidebar'
import { ChatWindow } from './components/ChatWindow'
import { InputBar } from './components/InputBar'
import { LoadingIndicator } from './components/LoadingIndicator'

function getTitle(messages: Message[]): string {
  const first = messages.find(m => m.role === 'user')
  if (!first) return 'New conversation'
  return first.content.length > 40 ? first.content.slice(0, 40) + '…' : first.content
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>(loadMessages)
  const [conversations, setConversations] = useState<Conversation[]>(loadConversations)
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [streaming, setStreaming] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const [error, setError] = useState<string | null>(null)

  const isEmpty = messages.length === 0 && !streamingContent

  function archiveCurrent(msgs: Message[], currentId: string | null): string {
    const id = currentId ?? crypto.randomUUID()
    saveConversation({ id, title: getTitle(msgs), messages: msgs, updatedAt: Date.now() })
    return id
  }

  async function handleSend(text: string) {
    const capturedActiveId = activeConversationId
    const userMessage: Message = { role: 'user', content: text, timestamp: Date.now() }
    const next = [...messages, userMessage]
    setMessages(next)
    saveMessages(next)
    setError(null)
    setStreaming(true)
    setStreamingContent('')

    let accumulated = ''

    await streamMessage(
      next,
      (chunk) => {
        accumulated += chunk
        setStreamingContent(accumulated)
      },
      (msg) => {
        setError(msg)
        setStreaming(false)
        setStreamingContent('')
      },
      () => {
        const assistantMessage: Message = {
          role: 'assistant',
          content: accumulated,
          timestamp: Date.now(),
        }
        const final = [...next, assistantMessage]
        setMessages(final)
        saveMessages(final)
        setStreaming(false)
        setStreamingContent('')

        if (capturedActiveId) {
          saveConversation({ id: capturedActiveId, title: getTitle(final), messages: final, updatedAt: Date.now() })
          setConversations(loadConversations())
        }
      },
    )
  }

  function handleNewChat() {
    if (messages.length > 0) {
      archiveCurrent(messages, activeConversationId)
      setConversations(loadConversations())
    }
    setMessages([])
    clearMessages()
    setActiveConversationId(null)
    setError(null)
  }

  function handleDeleteConversation(id: string) {
    deleteConversation(id)
    setConversations(loadConversations())
    if (id === activeConversationId) {
      setMessages([])
      clearMessages()
      setActiveConversationId(null)
      setError(null)
    }
  }

  function handleSelectConversation(id: string) {
    if (id === activeConversationId) return

    if (messages.length > 0 && activeConversationId === null) {
      archiveCurrent(messages, null)
    }

    const conv = loadConversations().find(c => c.id === id)
    if (!conv) return
    setMessages(conv.messages)
    saveMessages(conv.messages)
    setActiveConversationId(id)
    setConversations(loadConversations())
    setError(null)
  }

  return (
    <div className="flex h-full bg-white">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
      />

      {/* Main */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {isEmpty ? (
          /* Empty state — centered */
          <div className="flex flex-col flex-1 items-center justify-center px-4">
            <h1 className="text-3xl font-semibold text-gray-800 mb-8">
              What can I help with?
            </h1>
            <div className="w-full max-w-2xl">
              <InputBar onSend={handleSend} disabled={streaming} centered />
            </div>
          </div>
        ) : (
          /* Chat view */
          <>
            <ChatWindow messages={messages} streamingContent={streamingContent} />
            {streaming && !streamingContent && <LoadingIndicator />}
            {error && (
              <div className="max-w-2xl mx-auto w-full px-4 mb-2">
                <div className="px-4 py-2.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl">
                  ⚠ {error}
                </div>
              </div>
            )}
            <InputBar onSend={handleSend} disabled={streaming} />
          </>
        )}
      </div>
    </div>
  )
}
