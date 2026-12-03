import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPoliciesRouter = t.router({
  getActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.optionalKey(Schema.String),
          PolicyNames: Schema.optionalKey(Schema.Array(PolicyNameSchema)),
          Action: Schema.Literal('DescribeLoadBalancerPolicies'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeLoadBalancerPolicies'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
