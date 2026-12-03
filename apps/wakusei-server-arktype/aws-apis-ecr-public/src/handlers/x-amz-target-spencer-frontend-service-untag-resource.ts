import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.UntagResource',
    description: 'Deletes specified tags from a resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
