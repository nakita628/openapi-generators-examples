import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToClientVpnTargetNetworkRouter = t.router({
  getActionApplySecurityGroupsToClientVpnTargetNetwork: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        VpcId: v.string(),
        SecurityGroupId: v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToClientVpnTargetNetwork: t.procedure
    .input(
      v.object({
        Action: v.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
