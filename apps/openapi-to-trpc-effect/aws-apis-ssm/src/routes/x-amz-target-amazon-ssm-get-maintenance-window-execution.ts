import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMaintenanceWindowExecutionRequestSchema,
  GetMaintenanceWindowExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowExecutionRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecution: t.procedure
    .input(Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
