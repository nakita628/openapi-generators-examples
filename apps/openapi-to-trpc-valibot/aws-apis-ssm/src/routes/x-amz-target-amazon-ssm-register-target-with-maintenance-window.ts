import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterTargetWithMaintenanceWindowRequestSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow: t.procedure
    .input(RegisterTargetWithMaintenanceWindowRequestSchema)
    .output(RegisterTargetWithMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
