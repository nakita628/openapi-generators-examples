import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterTaskFromMaintenanceWindowRequestSchema,
  DeregisterTaskFromMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterTaskFromMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterTaskFromMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterTaskFromMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
