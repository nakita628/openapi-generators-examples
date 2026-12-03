import { os } from '@orpc/server'
import { RemoveTagsRequestSchema, RemoveTagsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RemoveTags',
    description: 'Removes the specified tags from a trail, event data store, or channel.',
    successDescription: 'Success',
  })
  .input(RemoveTagsRequestSchema)
  .output(RemoveTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
