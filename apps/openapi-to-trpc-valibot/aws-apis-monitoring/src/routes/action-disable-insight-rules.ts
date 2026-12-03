import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableInsightRulesRouter = t.router({
  getActionDisableInsightRules: t.procedure
    .input(
      v.object({
        RuleNames: v.array(InsightRuleNameSchema),
        Action: v.literal('DisableInsightRules'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableInsightRules: t.procedure
    .input(v.object({ Action: v.literal('DisableInsightRules'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
