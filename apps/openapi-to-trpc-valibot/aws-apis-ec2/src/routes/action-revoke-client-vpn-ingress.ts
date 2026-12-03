import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRevokeClientVpnIngressRouter = t.router({
  getActionRevokeClientVpnIngress: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        TargetNetworkCidr: v.string(),
        AccessGroupId: v.optional(v.string()),
        RevokeAllGroups: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RevokeClientVpnIngress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeClientVpnIngress: t.procedure
    .input(
      v.object({ Action: v.literal('RevokeClientVpnIngress'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
