import { initTRPC, TRPCError } from '@trpc/server'
import { StartAppReplicationRequestSchema, StartAppReplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024StartAppReplication: t.procedure
    .input(StartAppReplicationRequestSchema)
    .output(StartAppReplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
