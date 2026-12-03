import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionBatchModifyClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=BatchModifyClusterSnapshots',
    description: 'Modifies the settings for a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotIdentifierList: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      ManualSnapshotRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Force: z.stringbool().exactOptional(),
      Action: z.literal('BatchModifyClusterSnapshots'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchModifyClusterSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=BatchModifyClusterSnapshots',
    description: 'Modifies the settings for a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('BatchModifyClusterSnapshots'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
