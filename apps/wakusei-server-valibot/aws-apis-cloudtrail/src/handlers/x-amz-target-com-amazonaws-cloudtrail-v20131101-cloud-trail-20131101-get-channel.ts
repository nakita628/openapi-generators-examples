import { os } from '@orpc/server'
import { GetChannelRequestSchema, GetChannelResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetChannel',
    description: ' Returns information about a specific channel. ',
    successDescription: 'Success',
  })
  .input(GetChannelRequestSchema)
  .output(GetChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
