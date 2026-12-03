import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
    description: 'List the tags for an Amazon ECR Public resource.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
