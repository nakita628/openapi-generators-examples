import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMaintenanceWindowExecutionTaskRequestSchema,
  GetMaintenanceWindowExecutionTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTask: t.procedure
    .input(Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMaintenanceWindowExecutionTaskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
