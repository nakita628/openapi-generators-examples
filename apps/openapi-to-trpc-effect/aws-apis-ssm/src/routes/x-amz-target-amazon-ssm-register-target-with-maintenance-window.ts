import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterTargetWithMaintenanceWindowRequestSchema,
  RegisterTargetWithMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMRegisterTargetWithMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterTargetWithMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterTargetWithMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
