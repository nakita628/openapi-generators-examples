import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      SourceDBClusterSnapshotIdentifier: v.string(),
      TargetDBClusterSnapshotIdentifier: v.string(),
      KmsKeyId: v.optional(v.string()),
      PreSignedUrl: v.optional(v.string()),
      CopyTags: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CopyDBClusterSnapshot'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('CopyDBClusterSnapshot'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
