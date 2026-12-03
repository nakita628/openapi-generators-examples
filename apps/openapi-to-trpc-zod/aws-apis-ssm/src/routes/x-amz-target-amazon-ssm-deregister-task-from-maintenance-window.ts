import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterTaskFromMaintenanceWindowRequestSchema,
  DeregisterTaskFromMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow: t.procedure
    .input(DeregisterTaskFromMaintenanceWindowRequestSchema)
    .output(DeregisterTaskFromMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
