import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelResize = os
  .route({
    method: 'GET',
    path: '/#Action=CancelResize',
    description: 'Cancels a resize operation for a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('CancelResize'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('CancelResize'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
