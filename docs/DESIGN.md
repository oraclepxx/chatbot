# AI Chatbot Technical Design

## Tech Stack
- React + TypeScript + Vite
- Tailwind CSS
- Claude code oauth token
- LocalStorage for conversation history
- react-markdown for Markdown rendering

## Data Structure
- Message: role (user or assistant), content, timestamp
- Conversation history stored in LocalStorage

## Token Integration
- Uses Claude code token
- Stream mode enabled for streaming output
- OAuth token stored in environment variables
