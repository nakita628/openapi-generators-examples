import { os } from '@orpc/server'
import { UpdateNetworkProfileRequestSchema, UpdateNetworkProfileResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateNetworkProfile',
    description: 'Updates the network profile.',
    successDescription: 'Success',
  })
  .input(UpdateNetworkProfileRequestSchema)
  .output(UpdateNetworkProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
