import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMaintenanceWindowTaskRequestSchema,
  GetMaintenanceWindowTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowTaskRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindowTask: t.procedure
    .input(Schema.toStandardSchemaV1(GetMaintenanceWindowTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMaintenanceWindowTaskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
