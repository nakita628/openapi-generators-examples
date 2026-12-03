import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessPointPortSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerListenersRouter = t.router({
  getActionDeleteLoadBalancerListeners: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        LoadBalancerPorts: z.array(AccessPointPortSchema),
        Action: z.literal('DeleteLoadBalancerListeners'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancerListeners: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteLoadBalancerListeners'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
