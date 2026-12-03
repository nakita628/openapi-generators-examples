import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApplyPendingMaintenanceActionMessageSchema,
  ApplyPendingMaintenanceActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction: t.procedure
    .input(Schema.toStandardSchemaV1(ApplyPendingMaintenanceActionMessageSchema))
    .output(Schema.toStandardSchemaV1(ApplyPendingMaintenanceActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
