import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetachLoadBalancerFromSubnetsRouter = t.router({
  getActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Subnets: v.array(SubnetIdSchema),
        Action: v.literal('DetachLoadBalancerFromSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      v.object({
        Action: v.literal('DetachLoadBalancerFromSubnets'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
