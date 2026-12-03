import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetReceiptRulePositionRouter = t.router({
  getActionSetReceiptRulePosition: t.procedure
    .input(
      z.object({
        RuleSetName: z.string(),
        RuleName: z.string(),
        After: z.string().exactOptional(),
        Action: z.literal('SetReceiptRulePosition'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetReceiptRulePosition: t.procedure
    .input(
      z.object({ Action: z.literal('SetReceiptRulePosition'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
