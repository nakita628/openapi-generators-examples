import { os } from '@orpc/server'
import { GetProjectRequestSchema, GetProjectResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetProject',
    description: 'Gets information about a project.',
    successDescription: 'Success',
  })
  .input(GetProjectRequestSchema)
  .output(GetProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
