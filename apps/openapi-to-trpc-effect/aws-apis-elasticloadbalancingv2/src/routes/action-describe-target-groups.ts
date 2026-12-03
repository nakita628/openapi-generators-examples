import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TargetGroupArnSchema, TargetGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetGroupsRouter = t.router({
  getActionDescribeTargetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.optionalKey(Schema.String),
          TargetGroupArns: Schema.optionalKey(Schema.Array(TargetGroupArnSchema)),
          Names: Schema.optionalKey(Schema.Array(TargetGroupNameSchema)),
          Marker: Schema.optionalKey(Schema.String),
          PageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            ),
          ),
          Action: Schema.Literal('DescribeTargetGroups'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeTargetGroups'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
