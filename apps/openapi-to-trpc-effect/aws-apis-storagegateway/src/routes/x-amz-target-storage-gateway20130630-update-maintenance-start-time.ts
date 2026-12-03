import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMaintenanceStartTimeInputSchema,
  UpdateMaintenanceStartTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTime: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMaintenanceStartTimeInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateMaintenanceStartTimeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
