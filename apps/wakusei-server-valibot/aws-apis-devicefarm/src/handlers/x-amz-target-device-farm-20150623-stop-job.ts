import { os } from '@orpc/server'
import { StopJobRequestSchema, StopJobResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623StopJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.StopJob',
    description:
      'Initiates a stop request for the current job. AWS Device Farm immediately stops the job on the device where tests have not started. You are not billed for this device. On the device where tests have started, setup suite and teardown suite tests run to completion on the device. You are billed for setup, teardown, and any tests that were in progress or already completed.',
    successDescription: 'Success',
  })
  .input(StopJobRequestSchema)
  .output(StopJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
