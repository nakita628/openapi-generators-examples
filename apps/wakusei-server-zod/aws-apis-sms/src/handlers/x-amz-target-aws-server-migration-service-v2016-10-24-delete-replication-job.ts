import { os } from '@orpc/server'
import {
  DeleteReplicationJobRequestSchema,
  DeleteReplicationJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    description:
      '<p>Deletes the specified replication job.</p> <p>After you delete a replication job, there are no further replication runs. Amazon Web Services deletes the contents of the Amazon S3 bucket used to store Server Migration Service artifacts. The AMIs created by the replication runs are not deleted.</p>',
    successDescription: 'Success',
  })
  .input(DeleteReplicationJobRequestSchema)
  .output(DeleteReplicationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
