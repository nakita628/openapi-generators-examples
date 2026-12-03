import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterTargetFromMaintenanceWindowRequestSchema,
  DeregisterTargetFromMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterTargetFromMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterTargetFromMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterTargetFromMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
