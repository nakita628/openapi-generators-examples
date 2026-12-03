import { os } from '@orpc/server'
import { TokenizeRequestSchema, TokenizeResponseSchema } from '../components'

export const postTokenize = os
  .route({
    method: 'POST',
    path: '/tokenize',
    tags: ['Text Embeddings Inference'],
    summary: 'Tokenize inputs',
    successDescription: 'Tokenized ids',
  })
  .input(TokenizeRequestSchema)
  .output(TokenizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
