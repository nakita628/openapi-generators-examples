import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UntagResource',
    description: 'Removes tags from a resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
