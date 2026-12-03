import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionPutDashboardRouter = t.router({
  getActionPutDashboard: t.procedure
    .input(
      v.object({
        DashboardName: v.string(),
        DashboardBody: v.string(),
        Action: v.literal('PutDashboard'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDashboard: t.procedure
    .input(v.object({ Action: v.literal('PutDashboard'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
