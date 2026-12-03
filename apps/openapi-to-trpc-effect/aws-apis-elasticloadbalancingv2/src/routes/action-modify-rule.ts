import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionSchema, RuleConditionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyRuleRouter = t.router({
  getActionModifyRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleArn: Schema.String,
          Conditions: Schema.optionalKey(Schema.Array(RuleConditionSchema)),
          Actions: Schema.optionalKey(Schema.Array(ActionSchema)),
          Action: Schema.Literal('ModifyRule'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyRule'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
