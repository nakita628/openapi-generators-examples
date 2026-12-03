import { os } from '@orpc/server'
import {
  StartOnDemandAppReplicationRequestSchema,
  StartOnDemandAppReplicationResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
    description: 'Starts an on-demand replication run for the specified application.',
    successDescription: 'Success',
  })
  .input(StartOnDemandAppReplicationRequestSchema)
  .output(StartOnDemandAppReplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
