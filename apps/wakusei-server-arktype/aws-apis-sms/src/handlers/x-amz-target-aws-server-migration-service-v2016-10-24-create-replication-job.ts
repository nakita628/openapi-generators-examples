import { os } from '@orpc/server'
import {
  CreateReplicationJobRequestSchema,
  CreateReplicationJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
    description:
      'Creates a replication job. The replication job schedules periodic replication runs to replicate your server to Amazon Web Services. Each replication run creates an Amazon Machine Image (AMI).',
    successDescription: 'Success',
  })
  .input(CreateReplicationJobRequestSchema)
  .output(CreateReplicationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
