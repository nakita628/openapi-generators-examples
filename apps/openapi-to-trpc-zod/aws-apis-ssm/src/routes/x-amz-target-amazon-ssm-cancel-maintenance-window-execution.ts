import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelMaintenanceWindowExecutionRequestSchema,
  CancelMaintenanceWindowExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCancelMaintenanceWindowExecutionRouter = t.router({
  postXAmzTargetAmazonSSMCancelMaintenanceWindowExecution: t.procedure
    .input(CancelMaintenanceWindowExecutionRequestSchema)
    .output(CancelMaintenanceWindowExecutionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
