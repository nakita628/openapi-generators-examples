import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerPolicyRouter = t.router({
  getActionCreateLoadBalancerPolicy: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        PolicyName: v.string(),
        PolicyTypeName: v.string(),
        PolicyAttributes: v.optional(v.array(PolicyAttributeSchema)),
        Action: v.literal('CreateLoadBalancerPolicy'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('CreateLoadBalancerPolicy'), Version: v.literal('2012-06-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
