import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteReceiptRuleRouter = t.router({
  getActionDeleteReceiptRule: t.procedure
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleName: v.string(),
        Action: v.literal('DeleteReceiptRule'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptRule: t.procedure
    .input(v.object({ Action: v.literal('DeleteReceiptRule'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
