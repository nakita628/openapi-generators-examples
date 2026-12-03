import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetReplicationJobsResponseSchema, ReplicationJobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          replicationJobId: v.intersect([
            ReplicationJobIdSchema,
            v.pipe(v.any(), v.description('The ID of the replication job.')),
          ]),
        }),
      ),
    )
    .output(GetReplicationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
