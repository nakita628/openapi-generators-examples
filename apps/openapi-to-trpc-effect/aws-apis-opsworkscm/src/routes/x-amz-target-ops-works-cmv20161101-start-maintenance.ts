import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartMaintenanceRequestSchema, StartMaintenanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101StartMaintenanceRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101StartMaintenance: t.procedure
    .input(Schema.toStandardSchemaV1(StartMaintenanceRequestSchema))
    .output(Schema.toStandardSchemaV1(StartMaintenanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
