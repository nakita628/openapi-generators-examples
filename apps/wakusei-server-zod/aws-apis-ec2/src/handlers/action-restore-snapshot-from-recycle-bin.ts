import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRestoreSnapshotFromRecycleBin = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreSnapshotFromRecycleBin',
    description:
      'Restores a snapshot from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin-working-with-snaps.html#recycle-bin-restore-snaps">Restore snapshots from the Recycle Bin</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('RestoreSnapshotFromRecycleBin'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreSnapshotFromRecycleBin = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreSnapshotFromRecycleBin',
    description:
      'Restores a snapshot from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin-working-with-snaps.html#recycle-bin-restore-snaps">Restore snapshots from the Recycle Bin</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RestoreSnapshotFromRecycleBin'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
