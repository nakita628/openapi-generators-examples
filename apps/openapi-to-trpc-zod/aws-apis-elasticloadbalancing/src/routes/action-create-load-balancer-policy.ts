import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerPolicyRouter = t.router({
  getActionCreateLoadBalancerPolicy: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        PolicyName: z.string(),
        PolicyTypeName: z.string(),
        PolicyAttributes: z.array(PolicyAttributeSchema).exactOptional(),
        Action: z.literal('CreateLoadBalancerPolicy'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerPolicy: t.procedure
    .input(
      z.object({ Action: z.literal('CreateLoadBalancerPolicy'), Version: z.literal('2012-06-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
