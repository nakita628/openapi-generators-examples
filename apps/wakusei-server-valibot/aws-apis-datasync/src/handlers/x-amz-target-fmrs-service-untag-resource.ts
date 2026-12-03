import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UntagResource',
    description: 'Removes tags from an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
