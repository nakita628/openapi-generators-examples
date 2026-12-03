import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.TagResource',
    description:
      'Associates a set of tags with a DAX resource. You can call <code>TagResource</code> up to 5 times per second, per account. ',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
