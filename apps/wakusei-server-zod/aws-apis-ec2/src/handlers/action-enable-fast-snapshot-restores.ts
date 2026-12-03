import { os } from '@orpc/server'
import * as z from 'zod'
import { SnapshotIdSchema, StringSchema } from '../components'

export const getActionEnableFastSnapshotRestores = os
  .route({
    method: 'GET',
    path: '/#Action=EnableFastSnapshotRestores',
    description:
      '<p>Enables fast snapshot restores for the specified snapshots in the specified Availability Zones.</p> <p>You get the full benefit of fast snapshot restores after they enter the <code>enabled</code> state. To get the current state of fast snapshot restores, use <a>DescribeFastSnapshotRestores</a>. To disable fast snapshot restores, use <a>DisableFastSnapshotRestores</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-fast-snapshot-restore.html">Amazon EBS fast snapshot restore</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AvailabilityZone: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      SourceSnapshotId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SnapshotIdSchema, z.any())),
      ),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('EnableFastSnapshotRestores'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableFastSnapshotRestores = os
  .route({
    method: 'POST',
    path: '/#Action=EnableFastSnapshotRestores',
    description:
      '<p>Enables fast snapshot restores for the specified snapshots in the specified Availability Zones.</p> <p>You get the full benefit of fast snapshot restores after they enter the <code>enabled</code> state. To get the current state of fast snapshot restores, use <a>DescribeFastSnapshotRestores</a>. To disable fast snapshot restores, use <a>DisableFastSnapshotRestores</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-fast-snapshot-restore.html">Amazon EBS fast snapshot restore</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('EnableFastSnapshotRestores'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
