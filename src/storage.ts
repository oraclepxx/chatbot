import type { Message, Conversation } from './types'

const STORAGE_KEY = 'chatbot_history'
const CONVERSATIONS_KEY = 'chatbot_conversations'

export function loadMessages(): Message[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Message[]) : []
  } catch {
    return []
  }
}

export function saveMessages(messages: Message[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
}

export function clearMessages(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function loadConversations(): Conversation[] {
  try {
    const raw = localStorage.getItem(CONVERSATIONS_KEY)
    return raw ? (JSON.parse(raw) as Conversation[]) : []
  } catch {
    return []
  }
}

export function deleteConversation(id: string): void {
  const list = loadConversations().filter(c => c.id !== id)
  localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(list))
}

export function saveConversation(conv: Conversation): void {
  const list = loadConversations()
  const idx = list.findIndex(c => c.id === conv.id)
  if (idx >= 0) {
    list[idx] = conv
  } else {
    list.unshift(conv)
  }
  localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(list))
}
