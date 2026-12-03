import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetReplicationRunsResponseSchema, ReplicationJobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
