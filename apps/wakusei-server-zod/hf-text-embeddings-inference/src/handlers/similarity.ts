import { os } from '@orpc/server'
import { SimilarityRequestSchema, SimilarityResponseSchema } from '../components'

export const postSimilarity = os
  .route({
    method: 'POST',
    path: '/similarity',
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Sentence Similarity. Returns a 424 status code if the model is not an embedding model.',
    successDescription: 'Sentence Similarity',
  })
  .input(SimilarityRequestSchema)
  .output(SimilarityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
