import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InsightRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableInsightRulesRouter = t.router({
  getActionDisableInsightRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleNames: Schema.Array(InsightRuleNameSchema),
          Action: Schema.Literal('DisableInsightRules'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableInsightRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisableInsightRules'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
