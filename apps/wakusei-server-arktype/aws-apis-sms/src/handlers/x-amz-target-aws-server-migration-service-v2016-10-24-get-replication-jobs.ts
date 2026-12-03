import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetReplicationJobsResponseSchema, ReplicationJobIdSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    description: 'Describes the specified replication job or all of your replication jobs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'replicationJobId?': type(ReplicationJobIdSchema).and(
        type('unknown').describe('The ID of the replication job.'),
      ),
    }),
  )
  .output(GetReplicationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
