import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReceiptRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionReorderReceiptRuleSetRouter = t.router({
  getActionReorderReceiptRuleSet: t.procedure
    .input(
      v.object({
        RuleSetName: v.string(),
        RuleNames: v.array(ReceiptRuleNameSchema),
        Action: v.literal('ReorderReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReorderReceiptRuleSet: t.procedure
    .input(
      v.object({ Action: v.literal('ReorderReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
