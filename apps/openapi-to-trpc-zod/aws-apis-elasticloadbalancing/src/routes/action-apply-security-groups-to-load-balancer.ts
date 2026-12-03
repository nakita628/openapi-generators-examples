import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToLoadBalancerRouter = t.router({
  getActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        SecurityGroups: z.array(SecurityGroupIdSchema),
        Action: z.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      z.object({
        Action: z.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
