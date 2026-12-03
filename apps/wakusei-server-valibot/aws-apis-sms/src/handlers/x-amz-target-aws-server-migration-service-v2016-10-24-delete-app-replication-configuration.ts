import { os } from '@orpc/server'
import {
  DeleteAppReplicationConfigurationRequestSchema,
  DeleteAppReplicationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
    description: 'Deletes the replication configuration for the specified application.',
    successDescription: 'Success',
  })
  .input(DeleteAppReplicationConfigurationRequestSchema)
  .output(DeleteAppReplicationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
