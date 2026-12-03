import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.UntagResource',
    description: 'Removes the specified tag or tags from the specified AWS CloudHSM cluster.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
