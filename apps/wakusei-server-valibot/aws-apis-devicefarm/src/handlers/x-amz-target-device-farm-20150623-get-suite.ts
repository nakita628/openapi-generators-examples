import { os } from '@orpc/server'
import { GetSuiteRequestSchema, GetSuiteResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetSuite = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetSuite',
    description: 'Gets information about a suite.',
    successDescription: 'Success',
  })
  .input(GetSuiteRequestSchema)
  .output(GetSuiteResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
