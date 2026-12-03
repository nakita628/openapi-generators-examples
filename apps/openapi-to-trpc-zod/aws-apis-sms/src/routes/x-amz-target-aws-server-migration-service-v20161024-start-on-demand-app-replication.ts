import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartOnDemandAppReplicationRequestSchema,
  StartOnDemandAppReplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication: t.procedure
      .input(StartOnDemandAppReplicationRequestSchema)
      .output(StartOnDemandAppReplicationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
