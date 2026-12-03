import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerPolicyRouter = t.router({
  getActionDeleteLoadBalancerPolicy: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        Action: v.literal('DeleteLoadBalancerPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancerPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
