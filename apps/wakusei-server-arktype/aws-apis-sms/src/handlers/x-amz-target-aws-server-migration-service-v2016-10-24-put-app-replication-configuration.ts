import { os } from '@orpc/server'
import {
  PutAppReplicationConfigurationRequestSchema,
  PutAppReplicationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
    description: 'Creates or updates the replication configuration for the specified application.',
    successDescription: 'Success',
  })
  .input(PutAppReplicationConfigurationRequestSchema)
  .output(PutAppReplicationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
