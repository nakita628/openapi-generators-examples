import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.TagResource',
    description:
      "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.",
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
