import { os } from '@orpc/server'
import { QueryV1QueryRequestSchema, QueryV1QueryResponseSchema } from '../components'

export const postQueryV1QueryFrontendServiceQuery = os
  .route({
    method: 'POST',
    path: '/query.v1.QueryFrontendService/Query',
    tags: ['query.v1.QueryFrontendService'],
    summary: 'Query',
    successDescription: 'Success',
  })
  .input(QueryV1QueryRequestSchema)
  .output(QueryV1QueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
