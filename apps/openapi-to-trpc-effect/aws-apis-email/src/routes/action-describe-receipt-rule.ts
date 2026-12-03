import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeReceiptRuleRouter = t.router({
  getActionDescribeReceiptRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          RuleName: Schema.String,
          Action: Schema.Literal('DescribeReceiptRule'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReceiptRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeReceiptRule'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
