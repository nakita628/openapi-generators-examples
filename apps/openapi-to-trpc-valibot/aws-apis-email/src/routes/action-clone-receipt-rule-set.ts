import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCloneReceiptRuleSetRouter = t.router({
  getActionCloneReceiptRuleSet: t.procedure
    .input(
      v.object({
        RuleSetName: v.string(),
        OriginalRuleSetName: v.string(),
        Action: v.literal('CloneReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCloneReceiptRuleSet: t.procedure
    .input(v.object({ Action: v.literal('CloneReceiptRuleSet'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
