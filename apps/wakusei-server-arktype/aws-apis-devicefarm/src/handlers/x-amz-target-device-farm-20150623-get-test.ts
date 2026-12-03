import { os } from '@orpc/server'
import { GetTestRequestSchema, GetTestResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetTest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetTest',
    description: 'Gets information about a test.',
    successDescription: 'Success',
  })
  .input(GetTestRequestSchema)
  .output(GetTestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
