import { os } from '@orpc/server'
import { GetNetworkProfileRequestSchema, GetNetworkProfileResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetNetworkProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetNetworkProfile',
    description: 'Returns information about a network profile.',
    successDescription: 'Success',
  })
  .input(GetNetworkProfileRequestSchema)
  .output(GetNetworkProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
