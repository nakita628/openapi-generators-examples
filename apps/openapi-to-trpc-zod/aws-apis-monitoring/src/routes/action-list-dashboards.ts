import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListDashboardsRouter = t.router({
  getActionListDashboards: t.procedure
    .input(
      z.object({
        DashboardNamePrefix: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListDashboards'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListDashboards: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListDashboards'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
