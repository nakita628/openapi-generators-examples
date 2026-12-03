import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCopyDBClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=CopyDBClusterSnapshot',
    description:
      '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceDBClusterSnapshotIdentifier: z.string(),
      TargetDBClusterSnapshotIdentifier: z.string(),
      KmsKeyId: z.string().exactOptional(),
      PreSignedUrl: z.string().exactOptional(),
      CopyTags: z.stringbool().exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CopyDBClusterSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyDBClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=CopyDBClusterSnapshot',
    description:
      '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CopyDBClusterSnapshot'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
