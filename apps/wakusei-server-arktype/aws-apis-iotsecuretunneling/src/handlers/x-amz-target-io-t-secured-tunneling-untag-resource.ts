import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.UntagResource',
    description: 'Removes a tag from a resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
