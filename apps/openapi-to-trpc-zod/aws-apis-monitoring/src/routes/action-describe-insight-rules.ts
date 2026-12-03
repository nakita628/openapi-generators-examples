import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeInsightRulesRouter = t.router({
  getActionDescribeInsightRules: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(500).exactOptional(),
        Action: z.literal('DescribeInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInsightRules: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
