import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMaintenanceWindowExecutionTaskInvocationRequestSchema,
  GetMaintenanceWindowExecutionTaskInvocationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocation: t.procedure
    .input(Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionTaskInvocationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionTaskInvocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
