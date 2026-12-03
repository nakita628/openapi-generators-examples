import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionAttachLoadBalancersRouter = t.router({
  getActionAttachLoadBalancers: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        LoadBalancerNames: v.array(XmlStringMaxLen255Schema),
        Action: v.literal('AttachLoadBalancers'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachLoadBalancers: t.procedure
    .input(v.object({ Action: v.literal('AttachLoadBalancers'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
