import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetVpnTunnelReplacementStatusRouter = t.router({
  getActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      z.object({
        VpnConnectionId: z.string(),
        VpnTunnelOutsideIpAddress: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetVpnTunnelReplacementStatus'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVpnTunnelReplacementStatus: t.procedure
    .input(
      z.object({
        Action: z.literal('GetVpnTunnelReplacementStatus'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
