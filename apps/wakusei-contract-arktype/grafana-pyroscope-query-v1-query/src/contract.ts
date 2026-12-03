import { oc } from '@orpc/contract'
import {
  QueryV1InvokeRequestSchema,
  QueryV1InvokeResponseSchema,
  QueryV1QueryRequestSchema,
  QueryV1QueryResponseSchema,
} from './components'

export const contract = {
  postQueryV1QueryBackendServiceInvoke: oc
    .route({
      method: 'POST',
      path: '/query.v1.QueryBackendService/Invoke',
      tags: ['query.v1.QueryBackendService'],
      summary: 'Invoke',
      successDescription: 'Success',
    })
    .input(QueryV1InvokeRequestSchema)
    .output(QueryV1InvokeResponseSchema),
  postQueryV1QueryFrontendServiceQuery: oc
    .route({
      method: 'POST',
      path: '/query.v1.QueryFrontendService/Query',
      tags: ['query.v1.QueryFrontendService'],
      summary: 'Query',
      successDescription: 'Success',
    })
    .input(QueryV1QueryRequestSchema)
    .output(QueryV1QueryResponseSchema),
}
