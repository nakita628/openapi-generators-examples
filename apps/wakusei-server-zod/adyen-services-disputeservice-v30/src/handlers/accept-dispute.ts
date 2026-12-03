import { os } from '@orpc/server'
import { AcceptDisputeRequestSchema, AcceptDisputeResponseSchema } from '../components'

export const postAcceptDispute = os
  .route({
    method: 'POST',
    path: '/acceptDispute',
    tags: ['General'],
    summary: 'Accept a dispute',
    description: 'Accepts a specific dispute.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(AcceptDisputeRequestSchema)
  .output(AcceptDisputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
