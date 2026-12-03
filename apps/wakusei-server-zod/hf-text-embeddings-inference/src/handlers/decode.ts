import { os } from '@orpc/server'
import { DecodeRequestSchema, DecodeResponseSchema } from '../components'

export const postDecode = os
  .route({
    method: 'POST',
    path: '/decode',
    tags: ['Text Embeddings Inference'],
    summary: 'Decode input ids',
    successDescription: 'Decoded ids',
  })
  .input(DecodeRequestSchema)
  .output(DecodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
