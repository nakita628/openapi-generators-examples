import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionPauseCluster = os
  .route({
    method: 'GET',
    path: '/#Action=PauseCluster',
    description: 'Pauses a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('PauseCluster'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPauseCluster = os
  .route({
    method: 'POST',
    path: '/#Action=PauseCluster',
    description: 'Pauses a cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('PauseCluster'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
