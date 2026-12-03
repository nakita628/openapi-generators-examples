import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteReplicationJobRequestSchema,
  DeleteReplicationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob: t.procedure
    .input(DeleteReplicationJobRequestSchema)
    .output(DeleteReplicationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
