import { os } from '@orpc/server'
import { GenerateRequestSchema, TokenizeResponseSchema } from '../components'

export const postTokenize = os
  .route({
    method: 'POST',
    path: '/tokenize',
    tags: ['Text Generation Inference'],
    summary: 'Tokenize inputs',
    successDescription: 'Tokenized ids',
  })
  .input(GenerateRequestSchema)
  .output(TokenizeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
