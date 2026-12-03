import { os } from '@orpc/server'
import { GetJobRequestSchema, GetJobResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetJob',
    description: 'Gets information about a job.',
    successDescription: 'Success',
  })
  .input(GetJobRequestSchema)
  .output(GetJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
