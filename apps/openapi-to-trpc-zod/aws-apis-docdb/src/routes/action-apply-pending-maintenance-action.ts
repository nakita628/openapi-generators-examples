import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionApplyPendingMaintenanceActionRouter = t.router({
  getActionApplyPendingMaintenanceAction: t.procedure
    .input(
      z.object({
        ResourceIdentifier: z.string(),
        ApplyAction: z.string(),
        OptInType: z.string(),
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyPendingMaintenanceAction: t.procedure
    .input(
      z.object({
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
