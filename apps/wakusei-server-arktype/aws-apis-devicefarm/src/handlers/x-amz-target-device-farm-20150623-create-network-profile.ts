import { os } from '@orpc/server'
import { CreateNetworkProfileRequestSchema, CreateNetworkProfileResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623CreateNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateNetworkProfile',
    description: 'Creates a network profile.',
    successDescription: 'Success',
  })
  .input(CreateNetworkProfileRequestSchema)
  .output(CreateNetworkProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
