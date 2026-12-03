import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetDashboardRouter = t.router({
  getActionGetDashboard: t.procedure
    .input(
      v.object({
        DashboardName: v.string(),
        Action: v.literal('GetDashboard'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDashboard: t.procedure
    .input(v.object({ Action: v.literal('GetDashboard'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
