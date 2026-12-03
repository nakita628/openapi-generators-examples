import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionBatchModifyClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=BatchModifyClusterSnapshots',
    description: 'Modifies the settings for a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotIdentifierList: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      ManualSnapshotRetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('BatchModifyClusterSnapshots'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('BatchModifyClusterSnapshots'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
