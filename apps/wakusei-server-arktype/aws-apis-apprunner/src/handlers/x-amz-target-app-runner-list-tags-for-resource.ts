import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListTagsForResource',
    description:
      'List tags that are associated with for an App Runner resource. The response contains a list of tag key-value pairs.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
