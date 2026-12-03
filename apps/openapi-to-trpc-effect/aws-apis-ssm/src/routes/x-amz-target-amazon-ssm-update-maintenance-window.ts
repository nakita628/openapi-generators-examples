import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMaintenanceWindowRequestSchema,
  UpdateMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMUpdateMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
