import { os } from '@orpc/server'
import { StartAppReplicationRequestSchema, StartAppReplicationResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024StartAppReplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
    description:
      'Starts replicating the specified application by creating replication jobs for each server in the application.',
    successDescription: 'Success',
  })
  .input(StartAppReplicationRequestSchema)
  .output(StartAppReplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
