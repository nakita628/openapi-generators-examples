import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReceiptRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionReorderReceiptRuleSetRouter = t.router({
  getActionReorderReceiptRuleSet: t.procedure
    .input(
      z.object({
        RuleSetName: z.string(),
        RuleNames: z.array(ReceiptRuleNameSchema),
        Action: z.literal('ReorderReceiptRuleSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReorderReceiptRuleSet: t.procedure
    .input(
      z.object({ Action: z.literal('ReorderReceiptRuleSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
