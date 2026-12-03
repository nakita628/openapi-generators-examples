import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeTargetGroupAttributesRouter = t.router({
  getActionDescribeTargetGroupAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TargetGroupArn: Schema.String,
          Action: Schema.Literal('DescribeTargetGroupAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroupAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeTargetGroupAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
