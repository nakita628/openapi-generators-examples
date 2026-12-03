import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetReplicationJobsResponseSchema, ReplicationJobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
