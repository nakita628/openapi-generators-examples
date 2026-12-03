import { os } from '@orpc/server'
import { RerankRequestSchema, RerankResponseSchema } from '../components'

export const postRerank = os
  .route({
    method: 'POST',
    path: '/rerank',
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Ranks. Returns a 424 status code if the model is not a Sequence Classification model with',
    description: 'a single class.',
    successDescription: 'Ranks',
  })
  .input(RerankRequestSchema)
  .output(RerankResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
