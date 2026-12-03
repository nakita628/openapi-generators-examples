import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMaintenanceWindowRequestSchema, GetMaintenanceWindowResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMGetMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(GetMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
