import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMaintenanceWindowTaskRequestSchema,
  UpdateMaintenanceWindowTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateMaintenanceWindowTaskRouter = t.router({
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTask: t.procedure
    .input(UpdateMaintenanceWindowTaskRequestSchema)
    .output(UpdateMaintenanceWindowTaskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
