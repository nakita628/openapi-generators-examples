import { os } from '@orpc/server'
import { CreateCompletionRequestSchema, CreateCompletionResponseSchema } from '../components'

export const postCompletions = os
  .route({
    method: 'POST',
    path: '/completions',
    tags: ['OpenAI'],
    summary: 'Creates a completion for the provided prompt and parameters',
  })
  .input(CreateCompletionRequestSchema)
  .output(CreateCompletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
