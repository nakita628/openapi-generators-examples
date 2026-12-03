import { os } from '@orpc/server'
import { StopDataSourceSyncJobRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob',
    description:
      "Stops a synchronization job that is currently running. You can't stop a scheduled synchronization job.",
    successDescription: 'Success',
  })
  .input(StopDataSourceSyncJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
