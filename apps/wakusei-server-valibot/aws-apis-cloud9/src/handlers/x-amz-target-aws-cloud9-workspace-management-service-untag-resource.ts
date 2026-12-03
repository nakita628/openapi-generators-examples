import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
    description: 'Removes tags from an Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
