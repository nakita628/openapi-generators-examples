import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.UntagResource',
    description: 'Removes one or more tags from the specified Direct Connect resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
