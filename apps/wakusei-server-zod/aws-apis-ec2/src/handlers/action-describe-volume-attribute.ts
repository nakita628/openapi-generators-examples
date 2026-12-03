import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeVolumeAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVolumeAttribute',
    description:
      '<p>Describes the specified attribute of the specified volume. You can specify only one attribute at a time.</p> <p>For more information about EBS volumes, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumes.html">Amazon EBS volumes</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.enum(['autoEnableIO', 'productCodes']),
      VolumeId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeVolumeAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVolumeAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVolumeAttribute',
    description:
      '<p>Describes the specified attribute of the specified volume. You can specify only one attribute at a time.</p> <p>For more information about EBS volumes, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumes.html">Amazon EBS volumes</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeVolumeAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
