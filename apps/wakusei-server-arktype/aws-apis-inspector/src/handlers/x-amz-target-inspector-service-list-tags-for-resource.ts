import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListTagsForResource',
    description: 'Lists all tags associated with an assessment template.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
