import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMaintenanceWindowRequestSchema,
  CreateMaintenanceWindowResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateMaintenanceWindowRouter = t.router({
  postXAmzTargetAmazonSSMCreateMaintenanceWindow: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMaintenanceWindowRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMaintenanceWindowResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
