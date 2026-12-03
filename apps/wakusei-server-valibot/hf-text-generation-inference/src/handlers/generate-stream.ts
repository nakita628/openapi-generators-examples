import { os } from '@orpc/server'
import { GenerateRequestSchema } from '../components'

export const postGenerateStream = os
  .route({
    method: 'POST',
    path: '/generate_stream',
    tags: ['Text Generation Inference'],
    summary: 'Generate a stream of token using Server-Sent Events',
    successDescription: 'Generated Text',
  })
  .input(GenerateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
