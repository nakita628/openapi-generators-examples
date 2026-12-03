import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeAggregateIdFormatRouter = t.router({
  getActionDescribeAggregateIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeAggregateIdFormat'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAggregateIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeAggregateIdFormat'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
