import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeAccountLimitsRouter = t.router({
  getActionDescribeAccountLimits: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeAccountLimits'), Version: z.literal('2011-01-01') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountLimits: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeAccountLimits'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
