import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeReceiptRuleSetRouter = t.router({
  getActionDescribeReceiptRuleSet: t.procedure
    .input(
      v.object({
        RuleSetName: v.string(),
        Action: v.literal('DescribeReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReceiptRuleSet: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
