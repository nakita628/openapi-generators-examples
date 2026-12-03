import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RuleArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRulesRouter = t.router({
  getActionDescribeRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ListenerArn: Schema.optionalKey(Schema.String),
          RuleArns: Schema.optionalKey(Schema.Array(RuleArnSchema)),
          Marker: Schema.optionalKey(Schema.String),
          PageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            ),
          ),
          Action: Schema.Literal('DescribeRules'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeRules'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
