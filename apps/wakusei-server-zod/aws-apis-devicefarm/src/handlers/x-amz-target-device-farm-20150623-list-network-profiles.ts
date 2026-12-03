import { os } from '@orpc/server'
import { ListNetworkProfilesRequestSchema, ListNetworkProfilesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListNetworkProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles',
    description: 'Returns the list of available network profiles.',
    successDescription: 'Success',
  })
  .input(ListNetworkProfilesRequestSchema)
  .output(ListNetworkProfilesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
