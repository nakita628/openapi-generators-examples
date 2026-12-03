import { os } from '@orpc/server'
import { EmbedAllRequestSchema, EmbedAllResponseSchema } from '../components'

export const postEmbedAll = os
  .route({
    method: 'POST',
    path: '/embed_all',
    tags: ['Text Embeddings Inference'],
    summary: 'Get all Embeddings without Pooling.',
    description: 'Returns a 424 status code if the model is not an embedding model.',
    successDescription: 'Embeddings',
  })
  .input(EmbedAllRequestSchema)
  .output(EmbedAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
