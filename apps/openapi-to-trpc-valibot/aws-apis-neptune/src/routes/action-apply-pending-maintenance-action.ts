import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionApplyPendingMaintenanceActionRouter = t.router({
  getActionApplyPendingMaintenanceAction: t.procedure
    .input(
      v.object({
        ResourceIdentifier: v.string(),
        ApplyAction: v.string(),
        OptInType: v.string(),
        Action: v.literal('ApplyPendingMaintenanceAction'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyPendingMaintenanceAction: t.procedure
    .input(
      v.object({
        Action: v.literal('ApplyPendingMaintenanceAction'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
