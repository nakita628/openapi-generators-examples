import { os } from '@orpc/server'
import {
  CreateChatCompletionRequestSchema,
  CreateChatCompletionResponseSchema,
} from '../components'

export const postChatCompletions = os
  .route({
    method: 'POST',
    path: '/chat/completions',
    tags: ['OpenAI'],
    summary: 'Creates a completion for the chat message',
  })
  .input(CreateChatCompletionRequestSchema)
  .output(CreateChatCompletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
