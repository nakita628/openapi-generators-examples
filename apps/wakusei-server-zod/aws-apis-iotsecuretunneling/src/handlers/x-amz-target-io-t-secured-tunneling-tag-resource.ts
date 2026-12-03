import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.TagResource',
    description: 'A resource tag.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
