import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeReceiptRuleRouter = t.router({
  getActionDescribeReceiptRule: t.procedure
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleName: v.string(),
        Action: v.literal('DescribeReceiptRule'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReceiptRule: t.procedure
    .input(v.object({ Action: v.literal('DescribeReceiptRule'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
