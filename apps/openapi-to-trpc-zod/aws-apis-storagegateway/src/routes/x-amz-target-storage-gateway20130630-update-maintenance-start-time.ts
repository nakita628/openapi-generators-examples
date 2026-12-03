import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMaintenanceStartTimeInputSchema,
  UpdateMaintenanceStartTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTime: t.procedure
    .input(UpdateMaintenanceStartTimeInputSchema)
    .output(UpdateMaintenanceStartTimeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
