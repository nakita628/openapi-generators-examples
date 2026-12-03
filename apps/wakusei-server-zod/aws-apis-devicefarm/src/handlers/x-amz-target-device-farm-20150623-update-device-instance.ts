import { os } from '@orpc/server'
import { UpdateDeviceInstanceRequestSchema, UpdateDeviceInstanceResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateDeviceInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateDeviceInstance',
    description: 'Updates information about a private device instance.',
    successDescription: 'Success',
  })
  .input(UpdateDeviceInstanceRequestSchema)
  .output(UpdateDeviceInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
