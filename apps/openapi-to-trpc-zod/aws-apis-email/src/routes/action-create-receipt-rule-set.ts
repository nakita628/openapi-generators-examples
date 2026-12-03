import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateReceiptRuleSetRouter = t.router({
  getActionCreateReceiptRuleSet: t.procedure
    .input(
      z.object({
        RuleSetName: z.string(),
        Action: z.literal('CreateReceiptRuleSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReceiptRuleSet: t.procedure
    .input(
      z.object({ Action: z.literal('CreateReceiptRuleSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
