import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetachLoadBalancerFromSubnetsRouter = t.router({
  getActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        Subnets: z.array(SubnetIdSchema),
        Action: z.literal('DetachLoadBalancerFromSubnets'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachLoadBalancerFromSubnets: t.procedure
    .input(
      z.object({
        Action: z.literal('DetachLoadBalancerFromSubnets'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
