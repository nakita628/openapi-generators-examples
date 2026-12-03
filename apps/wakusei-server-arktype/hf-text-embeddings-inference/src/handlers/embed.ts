import { os } from '@orpc/server'
import { EmbedRequestSchema, EmbedResponseSchema } from '../components'

export const postEmbed = os
  .route({
    method: 'POST',
    path: '/embed',
    tags: ['Text Embeddings Inference'],
    summary: 'Get Embeddings. Returns a 424 status code if the model is not an embedding model.',
    successDescription: 'Embeddings',
  })
  .input(EmbedRequestSchema)
  .output(EmbedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
