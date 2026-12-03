import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelMaintenanceWindowExecutionRequestSchema,
  CancelMaintenanceWindowExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCancelMaintenanceWindowExecutionRouter = t.router({
  postXAmzTargetAmazonSSMCancelMaintenanceWindowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(CancelMaintenanceWindowExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelMaintenanceWindowExecutionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
