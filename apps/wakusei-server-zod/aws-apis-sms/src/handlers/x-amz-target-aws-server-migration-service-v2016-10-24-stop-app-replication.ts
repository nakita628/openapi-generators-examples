import { os } from '@orpc/server'
import { StopAppReplicationRequestSchema, StopAppReplicationResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024StopAppReplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
    description:
      'Stops replicating the specified application by deleting the replication job for each server in the application.',
    successDescription: 'Success',
  })
  .input(StopAppReplicationRequestSchema)
  .output(StopAppReplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
