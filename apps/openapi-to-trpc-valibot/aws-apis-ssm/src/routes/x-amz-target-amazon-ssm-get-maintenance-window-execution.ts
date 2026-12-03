import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMaintenanceWindowExecutionRequestSchema,
  GetMaintenanceWindowExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowExecutionRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecution: t.procedure
    .input(GetMaintenanceWindowExecutionRequestSchema)
    .output(GetMaintenanceWindowExecutionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
