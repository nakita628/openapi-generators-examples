import { os } from '@orpc/server'
import { UntagResourceRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.UntagResource',
    description: 'Deletes specified tags from a resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
