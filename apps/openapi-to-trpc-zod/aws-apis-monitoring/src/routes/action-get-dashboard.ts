import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetDashboardRouter = t.router({
  getActionGetDashboard: t.procedure
    .input(
      z.object({
        DashboardName: z.string(),
        Action: z.literal('GetDashboard'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDashboard: t.procedure
    .input(z.object({ Action: z.literal('GetDashboard'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
