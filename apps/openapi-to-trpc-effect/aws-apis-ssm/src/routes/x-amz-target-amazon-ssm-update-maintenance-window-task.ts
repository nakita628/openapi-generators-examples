import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMaintenanceWindowTaskRequestSchema,
  UpdateMaintenanceWindowTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateMaintenanceWindowTaskRouter = t.router({
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTask: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMaintenanceWindowTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMaintenanceWindowTaskResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
