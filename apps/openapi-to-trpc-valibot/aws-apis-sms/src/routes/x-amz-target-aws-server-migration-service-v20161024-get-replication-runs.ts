import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetReplicationRunsResponseSchema, ReplicationJobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
