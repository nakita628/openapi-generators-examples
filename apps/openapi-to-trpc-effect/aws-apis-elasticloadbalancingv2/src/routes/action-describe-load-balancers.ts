import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LoadBalancerArnSchema, LoadBalancerNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancersRouter = t.router({
  getActionDescribeLoadBalancers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArns: Schema.optionalKey(Schema.Array(LoadBalancerArnSchema)),
          Names: Schema.optionalKey(Schema.Array(LoadBalancerNameSchema)),
          Marker: Schema.optionalKey(Schema.String),
          PageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            ),
          ),
          Action: Schema.Literal('DescribeLoadBalancers'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeLoadBalancers'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
