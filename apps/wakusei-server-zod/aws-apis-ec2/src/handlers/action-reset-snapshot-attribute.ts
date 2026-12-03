import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResetSnapshotAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetSnapshotAttribute',
    description:
      '<p>Resets permission settings for the specified snapshot.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.enum(['productCodes', 'createVolumePermission']),
      SnapshotId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ResetSnapshotAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetSnapshotAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetSnapshotAttribute',
    description:
      '<p>Resets permission settings for the specified snapshot.</p> <p>For more information about modifying snapshot permissions, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-modifying-snapshot-permissions.html">Share a snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ResetSnapshotAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
