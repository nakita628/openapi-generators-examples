import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateReplaceRootVolumeTask = os
  .route({
    method: 'GET',
    path: '/#Action=CreateReplaceRootVolumeTask',
    description:
      '<p>Replaces the EBS-backed root volume for a <code>running</code> instance with a new volume that is restored to the original root volume\'s launch state, that is restored to a specific snapshot taken from the original root volume, or that is restored from an AMI that has the same key characteristics as that of the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html">Replace a root volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string(),
      SnapshotId: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ImageId: z.string().exactOptional(),
      DeleteReplacedRootVolume: z.stringbool().exactOptional(),
      Action: z.literal('CreateReplaceRootVolumeTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateReplaceRootVolumeTask = os
  .route({
    method: 'POST',
    path: '/#Action=CreateReplaceRootVolumeTask',
    description:
      '<p>Replaces the EBS-backed root volume for a <code>running</code> instance with a new volume that is restored to the original root volume\'s launch state, that is restored to a specific snapshot taken from the original root volume, or that is restored from an AMI that has the same key characteristics as that of the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replace-root.html">Replace a root volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateReplaceRootVolumeTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
