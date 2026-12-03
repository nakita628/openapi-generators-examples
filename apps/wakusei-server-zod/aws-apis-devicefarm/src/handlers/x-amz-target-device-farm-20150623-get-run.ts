import { os } from '@orpc/server'
import { GetRunRequestSchema, GetRunResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetRun',
    description: 'Gets information about a run.',
    successDescription: 'Success',
  })
  .input(GetRunRequestSchema)
  .output(GetRunResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
