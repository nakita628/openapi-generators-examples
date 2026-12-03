import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCloneReceiptRuleSetRouter = t.router({
  getActionCloneReceiptRuleSet: t.procedure
    .input(
      z.object({
        RuleSetName: z.string(),
        OriginalRuleSetName: z.string(),
        Action: z.literal('CloneReceiptRuleSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCloneReceiptRuleSet: t.procedure
    .input(z.object({ Action: z.literal('CloneReceiptRuleSet'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
