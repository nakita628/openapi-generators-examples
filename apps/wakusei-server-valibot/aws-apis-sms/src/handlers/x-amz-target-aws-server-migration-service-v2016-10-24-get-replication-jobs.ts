import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetReplicationJobsResponseSchema, ReplicationJobIdSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    description: 'Describes the specified replication job or all of your replication jobs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      replicationJobId: v.optional(
        v.intersect([
          ReplicationJobIdSchema,
          v.pipe(v.any(), v.description('The ID of the replication job.')),
        ]),
      ),
    }),
  )
  .output(GetReplicationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
