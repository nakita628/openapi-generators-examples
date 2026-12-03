import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteInsightRulesRouter = t.router({
  getActionDeleteInsightRules: t.procedure
    .input(
      v.object({
        RuleNames: v.array(InsightRuleNameSchema),
        Action: v.literal('DeleteInsightRules'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInsightRules: t.procedure
    .input(v.object({ Action: v.literal('DeleteInsightRules'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
