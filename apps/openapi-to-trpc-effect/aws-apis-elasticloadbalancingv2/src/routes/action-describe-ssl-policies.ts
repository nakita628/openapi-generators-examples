import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SslPolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSSLPoliciesRouter = t.router({
  getActionDescribeSSLPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Names: Schema.optionalKey(Schema.Array(SslPolicyNameSchema)),
          Marker: Schema.optionalKey(Schema.String),
          PageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            ),
          ),
          LoadBalancerType: Schema.optionalKey(
            Schema.Literals(['application', 'network', 'gateway']),
          ),
          Action: Schema.Literal('DescribeSSLPolicies'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSSLPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeSSLPolicies'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
