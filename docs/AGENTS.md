# AI Chatbot Development Instructions

## Project Overview
An AI chat assistant built with React + TypeScript, using the Claude API to implement conversation functionality.

## Development Standards
- Use TypeScript to ensure type safety
- Use Tailwind CSS for styling
- Read API keys from environment variables — no hardcoding
- Errors should have user-friendly messages

## Feature Requirements
- Implement streaming output — AI responses display character-by-character
- Support multi-turn conversations — send conversation history to the API
- Save conversation history to LocalStorage
- Support Markdown rendering and code syntax highlighting

## Notes
- Handle API call failures gracefully
- Show clear loading indicators
- Disable the input box while sending to prevent duplicate submissions

## Workflow Rules
- Mark each sub-task in TASKS.md as done (`- [x]`) when it is completed
- Do not modify PRD.md or DESIGN.md during implementation
