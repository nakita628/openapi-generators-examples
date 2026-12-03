import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.TagResource',
    description: 'Add a list of tags to a resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
