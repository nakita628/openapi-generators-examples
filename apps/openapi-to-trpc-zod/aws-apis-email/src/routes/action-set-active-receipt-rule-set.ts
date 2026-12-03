import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetActiveReceiptRuleSetRouter = t.router({
  getActionSetActiveReceiptRuleSet: t.procedure
    .input(
      z.object({
        RuleSetName: z.string().exactOptional(),
        Action: z.literal('SetActiveReceiptRuleSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetActiveReceiptRuleSet: t.procedure
    .input(
      z.object({ Action: z.literal('SetActiveReceiptRuleSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
