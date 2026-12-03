import { os } from '@orpc/server'
import { DeleteNetworkProfileRequestSchema, DeleteNetworkProfileResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteNetworkProfile',
    description: 'Deletes a network profile.',
    successDescription: 'Success',
  })
  .input(DeleteNetworkProfileRequestSchema)
  .output(DeleteNetworkProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
