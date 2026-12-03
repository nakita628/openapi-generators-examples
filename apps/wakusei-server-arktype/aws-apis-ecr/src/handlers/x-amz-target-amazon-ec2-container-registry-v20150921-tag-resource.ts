import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
    description:
      'Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
