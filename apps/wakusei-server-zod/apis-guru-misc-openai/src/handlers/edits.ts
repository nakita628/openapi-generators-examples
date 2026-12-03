import { os } from '@orpc/server'
import { CreateEditRequestSchema, CreateEditResponseSchema } from '../components'

export const postEdits = os
  .route({
    method: 'POST',
    path: '/edits',
    tags: ['OpenAI'],
    summary: 'Creates a new edit for the provided input, instruction, and parameters.',
  })
  .input(CreateEditRequestSchema)
  .output(CreateEditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
