import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoadBalancerAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyLoadBalancerAttributesRouter = t.router({
  getActionModifyLoadBalancerAttributes: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        Attributes: z.array(LoadBalancerAttributeSchema).max(20),
        Action: z.literal('ModifyLoadBalancerAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLoadBalancerAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyLoadBalancerAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
