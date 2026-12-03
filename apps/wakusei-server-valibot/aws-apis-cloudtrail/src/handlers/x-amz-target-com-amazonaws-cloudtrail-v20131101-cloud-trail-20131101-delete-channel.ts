import { os } from '@orpc/server'
import { DeleteChannelRequestSchema, DeleteChannelResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
    description: 'Deletes a channel.',
    successDescription: 'Success',
  })
  .input(DeleteChannelRequestSchema)
  .output(DeleteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
