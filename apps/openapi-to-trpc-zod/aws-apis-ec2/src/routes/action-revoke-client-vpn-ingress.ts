import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRevokeClientVpnIngressRouter = t.router({
  getActionRevokeClientVpnIngress: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        TargetNetworkCidr: z.string(),
        AccessGroupId: z.string().exactOptional(),
        RevokeAllGroups: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RevokeClientVpnIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeClientVpnIngress: t.procedure
    .input(
      z.object({ Action: z.literal('RevokeClientVpnIngress'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
