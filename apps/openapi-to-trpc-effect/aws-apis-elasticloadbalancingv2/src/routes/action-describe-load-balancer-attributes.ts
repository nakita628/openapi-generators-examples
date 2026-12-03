import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerAttributesRouter = t.router({
  getActionDescribeLoadBalancerAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerArn: Schema.String,
          Action: Schema.Literal('DescribeLoadBalancerAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeLoadBalancerAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
