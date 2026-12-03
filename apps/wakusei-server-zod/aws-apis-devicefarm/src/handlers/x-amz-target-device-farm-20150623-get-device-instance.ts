import { os } from '@orpc/server'
import { GetDeviceInstanceRequestSchema, GetDeviceInstanceResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetDeviceInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance',
    description:
      'Returns information about a device instance that belongs to a private device fleet.',
    successDescription: 'Success',
  })
  .input(GetDeviceInstanceRequestSchema)
  .output(GetDeviceInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
