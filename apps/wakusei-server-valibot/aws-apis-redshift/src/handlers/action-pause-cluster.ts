import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionPauseCluster = os
  .route({
    method: 'GET',
    path: '/#Action=PauseCluster',
    description: 'Pauses a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('PauseCluster'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('PauseCluster'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
