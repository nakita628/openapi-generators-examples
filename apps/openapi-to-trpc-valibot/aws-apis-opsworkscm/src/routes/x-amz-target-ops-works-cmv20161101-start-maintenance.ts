import { initTRPC, TRPCError } from '@trpc/server'
import { StartMaintenanceRequestSchema, StartMaintenanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101StartMaintenanceRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101StartMaintenance: t.procedure
    .input(StartMaintenanceRequestSchema)
    .output(StartMaintenanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
