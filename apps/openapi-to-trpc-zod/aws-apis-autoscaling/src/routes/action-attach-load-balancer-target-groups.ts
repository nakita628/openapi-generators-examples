import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen511Schema } from '../components'

const t = initTRPC.create()

export const ActionAttachLoadBalancerTargetGroupsRouter = t.router({
  getActionAttachLoadBalancerTargetGroups: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TargetGroupARNs: z.array(XmlStringMaxLen511Schema),
        Action: z.literal('AttachLoadBalancerTargetGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachLoadBalancerTargetGroups: t.procedure
    .input(
      z.object({
        Action: z.literal('AttachLoadBalancerTargetGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
