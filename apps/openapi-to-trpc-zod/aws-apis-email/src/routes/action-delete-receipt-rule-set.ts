import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteReceiptRuleSetRouter = t.router({
  getActionDeleteReceiptRuleSet: t.procedure
    .input(
      z.object({
        RuleSetName: z.string(),
        Action: z.literal('DeleteReceiptRuleSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReceiptRuleSet: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteReceiptRuleSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
