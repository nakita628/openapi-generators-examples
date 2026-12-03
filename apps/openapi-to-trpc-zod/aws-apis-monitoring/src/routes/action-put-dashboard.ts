import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPutDashboardRouter = t.router({
  getActionPutDashboard: t.procedure
    .input(
      z.object({
        DashboardName: z.string(),
        DashboardBody: z.string(),
        Action: z.literal('PutDashboard'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDashboard: t.procedure
    .input(z.object({ Action: z.literal('PutDashboard'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
