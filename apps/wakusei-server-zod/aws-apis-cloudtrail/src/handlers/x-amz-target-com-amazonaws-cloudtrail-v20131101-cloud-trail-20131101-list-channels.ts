import { os } from '@orpc/server'
import * as z from 'zod'
import { ListChannelsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListChannels',
    description: ' Lists the channels in the current account, and their source names. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
