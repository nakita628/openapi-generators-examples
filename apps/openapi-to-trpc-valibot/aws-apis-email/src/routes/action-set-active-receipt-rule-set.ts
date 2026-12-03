import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetActiveReceiptRuleSetRouter = t.router({
  getActionSetActiveReceiptRuleSet: t.procedure
    .input(
      v.object({
        RuleSetName: v.optional(v.string()),
        Action: v.literal('SetActiveReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetActiveReceiptRuleSet: t.procedure
    .input(
      v.object({ Action: v.literal('SetActiveReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
