import { os } from '@orpc/server'
import { DeleteDevicePoolRequestSchema, DeleteDevicePoolResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteDevicePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteDevicePool',
    description:
      'Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system.',
    successDescription: 'Success',
  })
  .input(DeleteDevicePoolRequestSchema)
  .output(DeleteDevicePoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
