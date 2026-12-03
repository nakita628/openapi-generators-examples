import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetHealthRouter = t.router({
  getActionDescribeTargetHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TargetGroupArn: Schema.String,
          Targets: Schema.optionalKey(Schema.Array(TargetDescriptionSchema)),
          Action: Schema.Literal('DescribeTargetHealth'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeTargetHealth'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
