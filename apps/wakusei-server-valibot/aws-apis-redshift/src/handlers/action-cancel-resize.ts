import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCancelResize = os
  .route({
    method: 'GET',
    path: '/#Action=CancelResize',
    description: 'Cancels a resize operation for a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('CancelResize'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelResize = os
  .route({
    method: 'POST',
    path: '/#Action=CancelResize',
    description: 'Cancels a resize operation for a cluster.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CancelResize'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
