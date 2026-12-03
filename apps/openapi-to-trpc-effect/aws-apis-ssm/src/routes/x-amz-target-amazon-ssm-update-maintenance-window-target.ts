import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMaintenanceWindowTargetRequestSchema,
  UpdateMaintenanceWindowTargetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateMaintenanceWindowTargetRouter = t.router({
  postXAmzTargetAmazonSSMUpdateMaintenanceWindowTarget: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMaintenanceWindowTargetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMaintenanceWindowTargetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
