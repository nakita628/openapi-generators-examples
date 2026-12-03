import { os } from '@orpc/server'
import {
  UpdateInstanceProfileRequestSchema,
  UpdateInstanceProfileResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile',
    description: 'Updates information about an existing private device instance profile.',
    successDescription: 'Success',
  })
  .input(UpdateInstanceProfileRequestSchema)
  .output(UpdateInstanceProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
