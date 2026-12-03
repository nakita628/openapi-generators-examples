import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.TagResource',
    description: 'Assigns tags to a resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
