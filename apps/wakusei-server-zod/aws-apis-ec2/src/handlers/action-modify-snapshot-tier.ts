import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifySnapshotTier = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySnapshotTier',
    description:
      'Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotId: z.string(),
      StorageTier: z.literal('archive').exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifySnapshotTier'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySnapshotTier = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySnapshotTier',
    description:
      'Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifySnapshotTier'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
