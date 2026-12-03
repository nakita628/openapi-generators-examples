import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterTaskWithMaintenanceWindowRequestSchema,
  RegisterTaskWithMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMRegisterTaskWithMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterTaskWithMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterTaskWithMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
