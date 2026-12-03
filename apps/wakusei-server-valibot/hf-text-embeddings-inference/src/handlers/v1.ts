import { os } from '@orpc/server'
import { OpenAICompatRequestSchema, OpenAICompatResponseSchema } from '../components'

export const postV1Embeddings = os
  .route({
    method: 'POST',
    path: '/v1/embeddings',
    tags: ['Text Embeddings Inference'],
    summary:
      'OpenAI compatible route. Returns a 424 status code if the model is not an embedding model.',
    successDescription: 'Embeddings',
  })
  .input(OpenAICompatRequestSchema)
  .output(OpenAICompatResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
