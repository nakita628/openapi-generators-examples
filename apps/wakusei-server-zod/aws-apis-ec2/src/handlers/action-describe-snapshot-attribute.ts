import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeSnapshotAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSnapshotAttribute',
    description:
      '<p>Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time.</p> <p>For more information about EBS snapshots, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSSnapshots.html">Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.enum(['productCodes', 'createVolumePermission']),
      SnapshotId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeSnapshotAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSnapshotAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSnapshotAttribute',
    description:
      '<p>Describes the specified attribute of the specified snapshot. You can specify only one attribute at a time.</p> <p>For more information about EBS snapshots, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSSnapshots.html">Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeSnapshotAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
