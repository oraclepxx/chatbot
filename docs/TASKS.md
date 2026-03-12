# AI Chatbot Tasks

## Setup
- [x] Initialize project with Vite + React + TypeScript
- [x] Install and configure Tailwind CSS
- [x] Install dependencies: `react-markdown`, `react-syntax-highlighter`
- [x] Set up `.env` file with Claude API OAuth token

## Data Layer
- [x] Define `Message` type: `role` (user | assistant), `content`, `timestamp`
- [x] Implement LocalStorage helpers: load and save conversation history

## API Integration
- [x] Create API client using Claude code OAuth token
- [x] Implement streaming Chat Completions call
- [x] Pass full conversation history on each request
- [x] Handle API errors with user-friendly error messages

## UI Components
- [x] `ChatWindow` — scrollable message list
- [x] `MessageBubble` — user messages on right, AI messages on left
- [x] `MarkdownRenderer` — render Markdown with code syntax highlighting
- [x] `InputBar` — text input + send button at the bottom
- [x] Loading indicator while awaiting AI response

## Core Features
- [x] Send user message and display in chat
- [x] Stream AI response character-by-character into the UI
- [x] Maintain multi-turn conversation context
- [x] Persist conversation history to LocalStorage (survives page refresh)
- [x] Clear conversation button to start a new topic
- [x] Disable input while a response is streaming (prevent duplicate sends)

## Conversation History
- [x] Auto-save the current conversation when a new chat starts
- [x] List all history conversations in a left sidebar
- [x] Retrieve and display a selected history conversation
- [x] Delete an existing history conversation

## Polish
- [x] Clean, modern chat UI (WeChat-style layout)
- [x] Graceful error display on API failure
- [x] Auto-scroll to latest message
