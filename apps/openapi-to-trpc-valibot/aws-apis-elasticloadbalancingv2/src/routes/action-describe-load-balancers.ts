import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoadBalancerArnSchema, LoadBalancerNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancersRouter = t.router({
  getActionDescribeLoadBalancers: t.procedure
    .input(
      v.object({
        LoadBalancerArns: v.optional(v.array(LoadBalancerArnSchema)),
        Names: v.optional(v.array(LoadBalancerNameSchema)),
        Marker: v.optional(v.string()),
        PageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))),
        Action: v.literal('DescribeLoadBalancers'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancers: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeLoadBalancers'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
