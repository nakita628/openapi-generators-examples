import { os } from '@orpc/server'
import { QueryV1InvokeRequestSchema, QueryV1InvokeResponseSchema } from '../components'

export const postQueryV1QueryBackendServiceInvoke = os
  .route({
    method: 'POST',
    path: '/query.v1.QueryBackendService/Invoke',
    tags: ['query.v1.QueryBackendService'],
    summary: 'Invoke',
    successDescription: 'Success',
  })
  .input(QueryV1InvokeRequestSchema)
  .output(QueryV1InvokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
