import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionApplySecurityGroupsToClientVpnTargetNetworkRouter = t.router({
  getActionApplySecurityGroupsToClientVpnTargetNetwork: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        VpcId: z.string(),
        SecurityGroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplySecurityGroupsToClientVpnTargetNetwork: t.procedure
    .input(
      z.object({
        Action: z.literal('ApplySecurityGroupsToClientVpnTargetNetwork'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
