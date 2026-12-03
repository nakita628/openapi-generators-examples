import { os } from '@orpc/server'
import { ChatRequestSchema, ChatTokenizeResponseSchema } from '../components'

export const postChatTokenize = os
  .route({
    method: 'POST',
    path: '/chat_tokenize',
    tags: ['Text Generation Inference'],
    summary: 'Template and tokenize ChatRequest',
    successDescription: 'Templated and tokenized ChatRequest',
  })
  .input(ChatRequestSchema)
  .output(ChatTokenizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
