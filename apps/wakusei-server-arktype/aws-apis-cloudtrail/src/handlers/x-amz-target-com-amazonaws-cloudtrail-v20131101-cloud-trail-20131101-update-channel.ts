import { os } from '@orpc/server'
import { UpdateChannelRequestSchema, UpdateChannelResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
    description: 'Updates a channel specified by a required channel ARN or UUID.',
    successDescription: 'Success',
  })
  .input(UpdateChannelRequestSchema)
  .output(UpdateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
