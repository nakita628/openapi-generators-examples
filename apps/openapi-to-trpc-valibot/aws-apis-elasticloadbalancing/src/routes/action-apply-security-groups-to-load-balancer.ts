import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToLoadBalancerRouter = t.router({
  getActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        SecurityGroups: v.array(SecurityGroupIdSchema),
        Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToLoadBalancer: t.procedure
    .input(
      v.object({
        Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
