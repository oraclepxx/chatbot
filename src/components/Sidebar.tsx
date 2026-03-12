import { useState } from 'react'
import type { Conversation } from '../types'

interface Props {
  conversations: Conversation[]
  activeConversationId: string | null
  onNewChat: () => void
  onSelectConversation: (id: string) => void
  onDeleteConversation: (id: string) => void
}

export function Sidebar({ conversations, activeConversationId, onNewChat, onSelectConversation, onDeleteConversation }: Props) {
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const sorted = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt)

  function handleDeleteClick(e: React.MouseEvent, id: string) {
    e.stopPropagation()
    setPendingDeleteId(id)
  }

  function handleConfirmDelete() {
    if (pendingDeleteId) onDeleteConversation(pendingDeleteId)
    setPendingDeleteId(null)
  }

  return (
    <div className="w-64 h-full bg-[#f9f9f9] border-r border-gray-200 flex flex-col shrink-0">
      <div className="p-3">
        <button
          onClick={onNewChat}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-gray-200 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          New chat
        </button>
      </div>

      {sorted.length > 0 && (
        <div className="flex-1 overflow-y-auto px-3 pb-3">
          <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wide px-3 mb-1">History</p>
          <ul className="space-y-0.5">
            {sorted.map(conv => (
              <li key={conv.id} className="group relative">
                <button
                  onClick={() => onSelectConversation(conv.id)}
                  className={`w-full text-left px-3 py-2 pr-8 rounded-xl text-sm truncate transition-colors ${
                    conv.id === activeConversationId
                      ? 'bg-gray-200 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                  title={conv.title}
                >
                  {conv.title}
                </button>
                <button
                  onClick={(e) => handleDeleteClick(e, conv.id)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete conversation"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Confirm delete dialog */}
      {pendingDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-72 flex flex-col gap-4">
            <div>
              <p className="text-sm font-semibold text-gray-800">Delete conversation?</p>
              <p className="text-xs text-gray-500 mt-1">This cannot be undone.</p>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setPendingDeleteId(null)}
                className="px-4 py-2 text-sm rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
