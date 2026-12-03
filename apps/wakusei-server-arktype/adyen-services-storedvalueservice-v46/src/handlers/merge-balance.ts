import { os } from '@orpc/server'
import {
  StoredValueBalanceMergeRequestSchema,
  StoredValueBalanceMergeResponseSchema,
} from '../components'

export const postMergeBalance = os
  .route({
    method: 'POST',
    path: '/mergeBalance',
    tags: ['General'],
    summary: 'Merge the balance of two cards.',
    description:
      'Increases the balance of the paymentmethod by the full amount left on the source paymentmethod',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(StoredValueBalanceMergeRequestSchema)
  .output(StoredValueBalanceMergeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
