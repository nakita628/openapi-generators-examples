import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetReplicationRunsResponseSchema, ReplicationJobIdSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    description: 'Describes the replication runs for the specified replication job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      replicationJobId: v.intersect([
        ReplicationJobIdSchema,
        v.pipe(v.any(), v.description('The ID of the replication job.')),
      ]),
    }),
  )
  .output(GetReplicationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
