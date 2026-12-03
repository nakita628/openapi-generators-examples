import { os } from '@orpc/server'
import { ListTagsRequestSchema, ListTagsResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3ListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.ListTags',
    description:
      'List all of the tags for a DAX cluster. You can call <code>ListTags</code> up to 10 times per second, per account.',
    successDescription: 'Success',
  })
  .input(ListTagsRequestSchema)
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
