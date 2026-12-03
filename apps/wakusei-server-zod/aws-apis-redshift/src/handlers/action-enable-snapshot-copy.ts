import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableSnapshotCopy = os
  .route({
    method: 'GET',
    path: '/#Action=EnableSnapshotCopy',
    description:
      'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      DestinationRegion: z.string().max(2147483647),
      RetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
      ManualSnapshotRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('EnableSnapshotCopy'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('EnableSnapshotCopy'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
