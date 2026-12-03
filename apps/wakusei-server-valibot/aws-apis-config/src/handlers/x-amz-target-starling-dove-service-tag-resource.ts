import { os } from '@orpc/server'
import { TagResourceRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.TagResource',
    description:
      'Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. If existing tags are specified, however, then their values will be updated. When a resource is deleted, the tags associated with that resource are deleted as well.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
