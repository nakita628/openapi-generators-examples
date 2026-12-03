import { os } from '@orpc/server'
import { GetDevicePoolRequestSchema, GetDevicePoolResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetDevicePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetDevicePool',
    description: 'Gets information about a device pool.',
    successDescription: 'Success',
  })
  .input(GetDevicePoolRequestSchema)
  .output(GetDevicePoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
