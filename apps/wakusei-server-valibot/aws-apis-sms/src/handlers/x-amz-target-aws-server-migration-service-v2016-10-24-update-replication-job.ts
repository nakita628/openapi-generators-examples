import { os } from '@orpc/server'
import {
  UpdateReplicationJobRequestSchema,
  UpdateReplicationJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    description: 'Updates the specified settings for the specified replication job.',
    successDescription: 'Success',
  })
  .input(UpdateReplicationJobRequestSchema)
  .output(UpdateReplicationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
