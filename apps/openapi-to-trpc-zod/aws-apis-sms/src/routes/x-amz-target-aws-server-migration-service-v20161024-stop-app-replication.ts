import { initTRPC, TRPCError } from '@trpc/server'
import { StopAppReplicationRequestSchema, StopAppReplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024StopAppReplication: t.procedure
    .input(StopAppReplicationRequestSchema)
    .output(StopAppReplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
