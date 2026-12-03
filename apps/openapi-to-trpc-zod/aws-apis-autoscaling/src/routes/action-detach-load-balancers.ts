import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDetachLoadBalancersRouter = t.router({
  getActionDetachLoadBalancers: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        LoadBalancerNames: z.array(XmlStringMaxLen255Schema),
        Action: z.literal('DetachLoadBalancers'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachLoadBalancers: t.procedure
    .input(z.object({ Action: z.literal('DetachLoadBalancers'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
