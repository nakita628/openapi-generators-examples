import { os } from '@orpc/server'
import {
  GetAppReplicationConfigurationRequestSchema,
  GetAppReplicationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
    description:
      'Retrieves the application replication configuration associated with the specified application.',
    successDescription: 'Success',
  })
  .input(GetAppReplicationConfigurationRequestSchema)
  .output(GetAppReplicationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
