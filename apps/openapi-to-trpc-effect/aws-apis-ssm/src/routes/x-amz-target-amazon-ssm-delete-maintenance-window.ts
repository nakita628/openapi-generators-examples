import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteMaintenanceWindowRequestSchema,
  DeleteMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMDeleteMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
