import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteReceiptRuleSetRouter = t.router({
  getActionDeleteReceiptRuleSet: t.procedure
    .input(
      v.object({
        RuleSetName: v.string(),
        Action: v.literal('DeleteReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptRuleSet: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
