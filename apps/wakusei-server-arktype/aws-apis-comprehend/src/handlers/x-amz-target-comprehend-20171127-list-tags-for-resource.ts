import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListTagsForResource',
    description: 'Lists all tags associated with a given Amazon Comprehend resource. ',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
