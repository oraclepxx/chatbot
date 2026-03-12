import Anthropic from '@anthropic-ai/sdk'
import type { Message } from './types'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

const MODEL = 'claude-sonnet-4-6'

export async function streamMessage(
  history: Message[],
  onChunk: (text: string) => void,
  onError: (message: string) => void,
  onDone: () => void,
): Promise<void> {
  try {
    const stream = await client.messages.stream({
      model: MODEL,
      max_tokens: 4096,
      messages: history.map(({ role, content }) => ({ role, content })),
    })

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        onChunk(event.delta.text)
      }
    }

    onDone()
  } catch (err) {
    const message =
      err instanceof Anthropic.APIError
        ? `API error ${err.status}: ${err.message}`
        : 'Something went wrong. Please try again.'
    onError(message)
  }
}
