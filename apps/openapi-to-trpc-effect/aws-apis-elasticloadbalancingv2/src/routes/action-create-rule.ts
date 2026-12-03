import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionSchema, RuleConditionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRuleRouter = t.router({
  getActionCreateRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ListenerArn: Schema.String,
          Conditions: Schema.Array(RuleConditionSchema),
          Priority: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          ),
          Actions: Schema.Array(ActionSchema),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
          Action: Schema.Literal('CreateRule'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateRule'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
