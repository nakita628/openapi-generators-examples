import { os } from '@orpc/server'
import * as z from 'zod'
import { GetReplicationJobsResponseSchema, ReplicationJobIdSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
    description: 'Describes the specified replication job or all of your replication jobs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      replicationJobId: z
        .intersection(
          ReplicationJobIdSchema,
          z.any().meta({ description: 'The ID of the replication job.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetReplicationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
