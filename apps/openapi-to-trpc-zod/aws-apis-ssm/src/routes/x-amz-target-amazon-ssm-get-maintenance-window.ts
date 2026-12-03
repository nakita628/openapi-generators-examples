import { initTRPC, TRPCError } from '@trpc/server'
import { GetMaintenanceWindowRequestSchema, GetMaintenanceWindowResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindow: t.procedure
    .input(GetMaintenanceWindowRequestSchema)
    .output(GetMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
