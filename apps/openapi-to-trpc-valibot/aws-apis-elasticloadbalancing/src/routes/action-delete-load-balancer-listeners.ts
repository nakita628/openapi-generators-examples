import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessPointPortSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteLoadBalancerListenersRouter = t.router({
  getActionDeleteLoadBalancerListeners: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerPorts: v.array(AccessPointPortSchema),
        Action: v.literal('DeleteLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLoadBalancerListeners: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
