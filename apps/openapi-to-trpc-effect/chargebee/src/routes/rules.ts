import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RuleSchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule: RuleSchema.annotate({ description: 'Resource object representing rule' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
