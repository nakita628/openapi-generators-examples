import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetReplicationRunsResponseSchema, ReplicationJobIdSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    description: 'Describes the replication runs for the specified replication job.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      replicationJobId: type(ReplicationJobIdSchema).and(
        type('unknown').describe('The ID of the replication job.'),
      ),
    }),
  )
  .output(GetReplicationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
