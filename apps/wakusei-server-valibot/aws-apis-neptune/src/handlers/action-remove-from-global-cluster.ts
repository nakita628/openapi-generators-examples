import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemoveFromGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveFromGlobalCluster',
    description:
      'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GlobalClusterIdentifier: v.pipe(
        v.string(),
        v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      DbClusterIdentifier: v.string(),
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
      'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('RemoveFromGlobalCluster'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
