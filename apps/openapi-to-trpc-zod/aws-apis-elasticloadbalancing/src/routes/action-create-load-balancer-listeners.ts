import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListenerSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLoadBalancerListenersRouter = t.router({
  getActionCreateLoadBalancerListeners: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        Listeners: z.array(ListenerSchema),
        Action: z.literal('CreateLoadBalancerListeners'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLoadBalancerListeners: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateLoadBalancerListeners'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
