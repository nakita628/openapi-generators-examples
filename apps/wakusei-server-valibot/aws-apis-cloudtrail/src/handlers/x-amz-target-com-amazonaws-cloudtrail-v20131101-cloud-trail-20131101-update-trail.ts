import { os } from '@orpc/server'
import { UpdateTrailRequestSchema, UpdateTrailResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateTrail',
    description:
      'Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. <code>UpdateTrail</code> must be called from the region in which the trail was created; otherwise, an <code>InvalidHomeRegionException</code> is thrown.',
    successDescription: 'Success',
  })
  .input(UpdateTrailRequestSchema)
  .output(UpdateTrailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
