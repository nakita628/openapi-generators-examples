import { os } from '@orpc/server'
import { CreateChannelRequestSchema, CreateChannelResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
    description:
      'Creates a channel for CloudTrail to ingest events from a partner or external source. After you create a channel, a CloudTrail Lake event data store can log events from the partner or source that you specify.',
    successDescription: 'Success',
  })
  .input(CreateChannelRequestSchema)
  .output(CreateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
