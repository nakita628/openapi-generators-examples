import { os } from '@orpc/server'
import { CreateDevicePoolRequestSchema, CreateDevicePoolResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623CreateDevicePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool',
    description: 'Creates a device pool.',
    successDescription: 'Success',
  })
  .input(CreateDevicePoolRequestSchema)
  .output(CreateDevicePoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
