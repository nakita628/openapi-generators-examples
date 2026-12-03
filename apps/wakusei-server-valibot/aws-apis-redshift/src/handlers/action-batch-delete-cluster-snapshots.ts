import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteClusterSnapshotMessageSchema } from '../components'

export const getActionBatchDeleteClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDeleteClusterSnapshots',
    description: 'Deletes a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Identifiers: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([DeleteClusterSnapshotMessageSchema, v.any()])),
      ),
      Action: v.literal('BatchDeleteClusterSnapshots'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchDeleteClusterSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=BatchDeleteClusterSnapshots',
    description: 'Deletes a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('BatchDeleteClusterSnapshots'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
