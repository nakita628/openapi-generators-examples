import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteInsightRulesRouter = t.router({
  getActionDeleteInsightRules: t.procedure
    .input(
      z.object({
        RuleNames: z.array(InsightRuleNameSchema),
        Action: z.literal('DeleteInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInsightRules: t.procedure
    .input(z.object({ Action: z.literal('DeleteInsightRules'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
