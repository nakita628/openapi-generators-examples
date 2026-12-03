import { os } from '@orpc/server'
import { GenerateRequestSchema, GenerateResponseSchema } from '../components'

export const postGenerate = os
  .route({
    method: 'POST',
    path: '/generate',
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens',
    successDescription: 'Generated Text',
  })
  .input(GenerateRequestSchema)
  .output(GenerateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
