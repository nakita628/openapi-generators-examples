import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReplaceVpnTunnelRouter = t.router({
  getActionReplaceVpnTunnel: t.procedure
    .input(
      v.object({
        VpnConnectionId: v.string(),
        VpnTunnelOutsideIpAddress: v.string(),
        ApplyPendingMaintenance: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ReplaceVpnTunnel'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceVpnTunnel: t.procedure
    .input(v.object({ Action: v.literal('ReplaceVpnTunnel'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
