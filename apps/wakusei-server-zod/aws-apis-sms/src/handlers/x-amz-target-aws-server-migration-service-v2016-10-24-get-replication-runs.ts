import { os } from '@orpc/server'
import * as z from 'zod'
import { GetReplicationRunsResponseSchema, ReplicationJobIdSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
    description: 'Describes the replication runs for the specified replication job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      replicationJobId: z.intersection(
        ReplicationJobIdSchema,
        z.any().meta({ description: 'The ID of the replication job.' }),
      ),
    }),
  )
  .output(GetReplicationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
