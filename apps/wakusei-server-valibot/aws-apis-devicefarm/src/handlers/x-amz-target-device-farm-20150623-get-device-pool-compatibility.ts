import { os } from '@orpc/server'
import {
  GetDevicePoolCompatibilityRequestSchema,
  GetDevicePoolCompatibilityResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibility = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetDevicePoolCompatibility',
    description: 'Gets information about compatibility with a device pool.',
    successDescription: 'Success',
  })
  .input(GetDevicePoolCompatibilityRequestSchema)
  .output(GetDevicePoolCompatibilityResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
