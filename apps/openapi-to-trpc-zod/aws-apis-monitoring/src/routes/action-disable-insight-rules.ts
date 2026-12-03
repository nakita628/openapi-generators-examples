import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableInsightRulesRouter = t.router({
  getActionDisableInsightRules: t.procedure
    .input(
      z.object({
        RuleNames: z.array(InsightRuleNameSchema),
        Action: z.literal('DisableInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableInsightRules: t.procedure
    .input(z.object({ Action: z.literal('DisableInsightRules'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
