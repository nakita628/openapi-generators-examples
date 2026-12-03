import { os } from '@orpc/server'
import { QueryRequestSchema, QueryResponseSchema } from '../components'

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    tags: ['Vector Operations'],
    summary: 'Query',
    description:
      'The `Query` operation searches a namespace, using a query vector. It retrieves the ids of the most similar items in a namespace, along with their similarity scores.',
    successDescription: 'A successful response',
  })
  .input(QueryRequestSchema)
  .output(QueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
