import { os } from '@orpc/server'
import { UpdateDevicePoolRequestSchema, UpdateDevicePoolResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateDevicePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateDevicePool',
    description:
      'Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all).',
    successDescription: 'Success',
  })
  .input(UpdateDevicePoolRequestSchema)
  .output(UpdateDevicePoolResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
