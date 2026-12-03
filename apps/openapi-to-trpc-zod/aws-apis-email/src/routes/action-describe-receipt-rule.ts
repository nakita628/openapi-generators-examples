import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeReceiptRuleRouter = t.router({
  getActionDescribeReceiptRule: t.procedure
    .input(
      z.object({
        RuleSetName: z.string(),
        RuleName: z.string(),
        Action: z.literal('DescribeReceiptRule'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReceiptRule: t.procedure
    .input(z.object({ Action: z.literal('DescribeReceiptRule'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
