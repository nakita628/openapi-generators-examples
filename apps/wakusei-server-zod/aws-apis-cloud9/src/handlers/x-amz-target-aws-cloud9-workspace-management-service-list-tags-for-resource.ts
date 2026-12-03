import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    description: 'Gets a list of the tags associated with an Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
