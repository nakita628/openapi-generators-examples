import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeLoggingStatusRouter = t.router({
  getActionDescribeLoggingStatus: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('DescribeLoggingStatus'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoggingStatus: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeLoggingStatus'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
