import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMaintenanceWindowTargetRequestSchema,
  UpdateMaintenanceWindowTargetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateMaintenanceWindowTargetRouter = t.router({
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTarget: t.procedure
    .input(UpdateMaintenanceWindowTargetRequestSchema)
    .output(UpdateMaintenanceWindowTargetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
