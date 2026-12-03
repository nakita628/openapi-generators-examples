import { os } from '@orpc/server'
import { ReversalRequestSchema, ReversalResponseSchema } from '../components'

export const postReversal = os
  .route({
    method: 'POST',
    path: '/reversal',
    summary: 'Reversal Request',
    description:
      'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
    successDescription:
      'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
  })
  .input(ReversalRequestSchema)
  .output(ReversalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
