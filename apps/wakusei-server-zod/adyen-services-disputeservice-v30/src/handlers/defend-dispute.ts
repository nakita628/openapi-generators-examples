import { os } from '@orpc/server'
import { DefendDisputeRequestSchema, DefendDisputeResponseSchema } from '../components'

export const postDefendDispute = os
  .route({
    method: 'POST',
    path: '/defendDispute',
    tags: ['General'],
    summary: 'Defend a dispute',
    description: 'Defends a specific dispute.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DefendDisputeRequestSchema)
  .output(DefendDisputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
