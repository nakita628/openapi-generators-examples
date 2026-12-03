import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.UntagResource',
    description: 'Removes a specific tag associated with an Amazon Comprehend resource. ',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
