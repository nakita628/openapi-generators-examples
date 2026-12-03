import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableInsightRulesRouter = t.router({
  getActionEnableInsightRules: t.procedure
    .input(
      z.object({
        RuleNames: z.array(InsightRuleNameSchema),
        Action: z.literal('EnableInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableInsightRules: t.procedure
    .input(z.object({ Action: z.literal('EnableInsightRules'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
