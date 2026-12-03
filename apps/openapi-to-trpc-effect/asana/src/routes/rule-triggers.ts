import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RuleTriggerRequestSchema, RuleTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const ruleTriggersRouter = t.router({
  postRuleTriggersRuleTriggerGidRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_trigger_gid: Schema.String,
          data: Schema.optionalKey(RuleTriggerRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RuleTriggerResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
