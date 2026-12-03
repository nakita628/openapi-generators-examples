import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.UntagResource',
    description: 'Remove tags from an App Runner resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
