import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen511Schema } from '../components'

const t = initTRPC.create()

export const ActionAttachLoadBalancerTargetGroupsRouter = t.router({
  getActionAttachLoadBalancerTargetGroups: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        TargetGroupARNs: v.array(XmlStringMaxLen511Schema),
        Action: v.literal('AttachLoadBalancerTargetGroups'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachLoadBalancerTargetGroups: t.procedure
    .input(
      v.object({
        Action: v.literal('AttachLoadBalancerTargetGroups'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
