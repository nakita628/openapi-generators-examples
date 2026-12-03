import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRemoveFromGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255),
      DbClusterIdentifier: z.string(),
      Action: z.literal('RemoveFromGlobalCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveFromGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('RemoveFromGlobalCluster'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
