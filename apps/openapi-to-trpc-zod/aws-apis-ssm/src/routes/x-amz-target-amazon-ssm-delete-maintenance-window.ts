import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteMaintenanceWindowRequestSchema,
  DeleteMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMDeleteMaintenanceWindow: t.procedure
    .input(DeleteMaintenanceWindowRequestSchema)
    .output(DeleteMaintenanceWindowResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
