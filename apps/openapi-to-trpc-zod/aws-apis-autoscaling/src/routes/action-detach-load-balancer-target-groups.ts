import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen511Schema } from '../components'

const t = initTRPC.create()

export const ActionDetachLoadBalancerTargetGroupsRouter = t.router({
  getActionDetachLoadBalancerTargetGroups: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TargetGroupARNs: z.array(XmlStringMaxLen511Schema),
        Action: z.literal('DetachLoadBalancerTargetGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachLoadBalancerTargetGroups: t.procedure
    .input(
      z.object({
        Action: z.literal('DetachLoadBalancerTargetGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
