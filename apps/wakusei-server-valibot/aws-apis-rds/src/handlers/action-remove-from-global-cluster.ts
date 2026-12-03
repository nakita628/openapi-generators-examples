import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemoveFromGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      '<p>Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalClusterIdentifier: v.optional(v.string()),
      DbClusterIdentifier: v.optional(v.string()),
      Action: v.literal('RemoveFromGlobalCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveFromGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      '<p>Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('RemoveFromGlobalCluster'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
