import { os } from '@orpc/server'
import {
  StartDataSourceSyncJobRequestSchema,
  StartDataSourceSyncJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob',
    description:
      'Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a <code>ResourceInUseException</code> exception.',
    successDescription: 'Success',
  })
  .input(StartDataSourceSyncJobRequestSchema)
  .output(StartDataSourceSyncJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
