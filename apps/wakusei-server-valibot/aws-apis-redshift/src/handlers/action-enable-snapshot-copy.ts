import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionEnableSnapshotCopy = os
  .route({
    method: 'GET',
    path: '/#Action=EnableSnapshotCopy',
    description:
      'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      DestinationRegion: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      RetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      SnapshotCopyGrantName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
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
      Action: v.literal('EnableSnapshotCopy'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableSnapshotCopy = os
  .route({
    method: 'POST',
    path: '/#Action=EnableSnapshotCopy',
    description:
      'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('EnableSnapshotCopy'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
