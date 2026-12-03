import { os } from '@orpc/server'
import {
  CreateInstanceProfileRequestSchema,
  CreateInstanceProfileResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623CreateInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateInstanceProfile',
    description:
      'Creates a profile that can be applied to one or more private fleet device instances.',
    successDescription: 'Success',
  })
  .input(CreateInstanceProfileRequestSchema)
  .output(CreateInstanceProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
