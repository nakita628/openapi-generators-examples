import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SslPolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSSLPoliciesRouter = t.router({
  getActionDescribeSSLPolicies: t.procedure
    .input(
      v.object({
        Names: v.optional(v.array(SslPolicyNameSchema)),
        Marker: v.optional(v.string()),
        PageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))),
        LoadBalancerType: v.optional(v.picklist(['application', 'network', 'gateway'])),
        Action: v.literal('DescribeSSLPolicies'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSSLPolicies: t.procedure
    .input(v.object({ Action: v.literal('DescribeSSLPolicies'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
