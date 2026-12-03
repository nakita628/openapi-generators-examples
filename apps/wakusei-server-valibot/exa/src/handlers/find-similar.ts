import { os } from '@orpc/server'
import { FindSimilarRequestSchema, FindSimilarResponseSchema } from '../components'

export const postFindSimilar = os
  .route({
    method: 'POST',
    path: '/findSimilar',
    summary: 'Find similar links',
    description:
      'Find links similar to the provided URL and optionally retrieve their contents. Deprecated: prefer `/search` with a query describing the source.',
    deprecated: true,
  })
  .input(FindSimilarRequestSchema)
  .output(FindSimilarResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
