import { os } from '@orpc/server'
import { CreateModerationRequestSchema, CreateModerationResponseSchema } from '../components'

export const postModerations = os
  .route({
    method: 'POST',
    path: '/moderations',
    tags: ['OpenAI'],
    summary: "Classifies if text violates OpenAI's Content Policy",
  })
  .input(CreateModerationRequestSchema)
  .output(CreateModerationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
