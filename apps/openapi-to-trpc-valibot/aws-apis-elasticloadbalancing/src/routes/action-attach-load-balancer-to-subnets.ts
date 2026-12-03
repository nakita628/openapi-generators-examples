import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachLoadBalancerToSubnetsRouter = t.router({
  getActionAttachLoadBalancerToSubnets: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Subnets: v.array(SubnetIdSchema),
        Action: v.literal('AttachLoadBalancerToSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachLoadBalancerToSubnets: t.procedure
    .input(
      v.object({
        Action: v.literal('AttachLoadBalancerToSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
