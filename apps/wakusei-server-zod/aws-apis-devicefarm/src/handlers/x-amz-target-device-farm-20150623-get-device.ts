import { os } from '@orpc/server'
import { GetDeviceRequestSchema, GetDeviceResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetDevice = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetDevice',
    description: 'Gets information about a unique device type.',
    successDescription: 'Success',
  })
  .input(GetDeviceRequestSchema)
  .output(GetDeviceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
