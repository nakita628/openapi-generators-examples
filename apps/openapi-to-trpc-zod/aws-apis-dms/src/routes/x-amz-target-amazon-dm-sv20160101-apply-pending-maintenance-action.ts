import { initTRPC, TRPCError } from '@trpc/server'
import {
  ApplyPendingMaintenanceActionMessageSchema,
  ApplyPendingMaintenanceActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction: t.procedure
    .input(ApplyPendingMaintenanceActionMessageSchema)
    .output(ApplyPendingMaintenanceActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
