import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMaintenanceWindowTaskRequestSchema,
  GetMaintenanceWindowTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowTaskRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowTask: t.procedure
    .input(GetMaintenanceWindowTaskRequestSchema)
    .output(GetMaintenanceWindowTaskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
