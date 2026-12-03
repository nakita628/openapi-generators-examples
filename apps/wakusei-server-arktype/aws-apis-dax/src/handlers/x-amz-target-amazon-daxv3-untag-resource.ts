import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.UntagResource',
    description:
      'Removes the association of tags from a DAX resource. You can call <code>UntagResource</code> up to 5 times per second, per account. ',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
