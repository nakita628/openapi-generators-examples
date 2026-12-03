import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReplaceVpnTunnelRouter = t.router({
  getActionReplaceVpnTunnel: t.procedure
    .input(
      z.object({
        VpnConnectionId: z.string(),
        VpnTunnelOutsideIpAddress: z.string(),
        ApplyPendingMaintenance: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ReplaceVpnTunnel'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceVpnTunnel: t.procedure
    .input(z.object({ Action: z.literal('ReplaceVpnTunnel'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
