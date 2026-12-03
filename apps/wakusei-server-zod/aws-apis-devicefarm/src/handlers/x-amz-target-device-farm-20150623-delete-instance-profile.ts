import { os } from '@orpc/server'
import {
  DeleteInstanceProfileRequestSchema,
  DeleteInstanceProfileResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteInstanceProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteInstanceProfile',
    description: 'Deletes a profile that can be applied to one or more private device instances.',
    successDescription: 'Success',
  })
  .input(DeleteInstanceProfileRequestSchema)
  .output(DeleteInstanceProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
