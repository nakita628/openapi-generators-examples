import { os } from '@orpc/server'
import { CreateTrailRequestSchema, CreateTrailResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
    description:
      'Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket. ',
    successDescription: 'Success',
  })
  .input(CreateTrailRequestSchema)
  .output(CreateTrailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
