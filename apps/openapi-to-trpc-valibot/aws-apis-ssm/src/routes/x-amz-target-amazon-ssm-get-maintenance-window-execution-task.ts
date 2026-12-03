import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMaintenanceWindowExecutionTaskRequestSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask: t.procedure
    .input(GetMaintenanceWindowExecutionTaskRequestSchema)
    .output(GetMaintenanceWindowExecutionTaskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
