import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteClusterSnapshotMessageSchema } from '../components'

export const getActionBatchDeleteClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDeleteClusterSnapshots',
    description: 'Deletes a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identifiers: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(DeleteClusterSnapshotMessageSchema, z.any())),
      ),
      Action: z.literal('BatchDeleteClusterSnapshots'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      Action: z.literal('BatchDeleteClusterSnapshots'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
