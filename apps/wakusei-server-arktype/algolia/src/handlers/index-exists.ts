import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIndexExists = os
  .route({
    method: 'GET',
    path: '/indexExists',
    tags: ['search'],
    summary: 'Check if an index exists or not',
    description:
      "You can initialize an index with any name. The index is created on Algolia's servers when you add objects or set settings. To prevent accidentally creating new indices, or changing existing indices, you can use the exists method. The exists method returns a boolean that indicates whether an initialized index has been created.\n",
    successDescription: 'Index exists.',
  })
  .input(type({ indexName: type('string') }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
