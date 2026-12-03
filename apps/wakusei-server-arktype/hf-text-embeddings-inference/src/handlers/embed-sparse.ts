import { os } from '@orpc/server'
import { EmbedSparseRequestSchema, EmbedSparseResponseSchema } from '../components'

export const postEmbedSparse = os
  .route({
    method: 'POST',
    path: '/embed_sparse',
    tags: ['Text Embeddings Inference'],
    summary:
      'Get Sparse Embeddings. Returns a 424 status code if the model is not an embedding model with SPLADE pooling.',
    successDescription: 'Embeddings',
  })
  .input(EmbedSparseRequestSchema)
  .output(EmbedSparseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
