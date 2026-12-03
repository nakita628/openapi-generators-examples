import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetVpnTunnelReplacementStatusRouter = t.router({
  getActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      v.object({
        VpnConnectionId: v.string(),
        VpnTunnelOutsideIpAddress: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetVpnTunnelReplacementStatus'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      v.object({
        Action: v.literal('GetVpnTunnelReplacementStatus'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
