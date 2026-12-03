import { os } from '@orpc/server'
import { GetInstanceProfileRequestSchema, GetInstanceProfileResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile',
    description: 'Returns information about the specified instance profile.',
    successDescription: 'Success',
  })
  .input(GetInstanceProfileRequestSchema)
  .output(GetInstanceProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
