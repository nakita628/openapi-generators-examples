import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UntagResource',
    description: 'Untags the specified tags from the specified WorkMail organization resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
