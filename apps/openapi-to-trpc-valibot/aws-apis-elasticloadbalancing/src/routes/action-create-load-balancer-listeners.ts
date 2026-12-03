import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListenerSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerListenersRouter = t.router({
  getActionCreateLoadBalancerListeners: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        Listeners: v.array(ListenerSchema),
        Action: v.literal('CreateLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerListeners: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateLoadBalancerListeners'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
