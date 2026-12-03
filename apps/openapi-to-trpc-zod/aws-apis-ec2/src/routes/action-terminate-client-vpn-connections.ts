import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionTerminateClientVpnConnectionsRouter = t.router({
  getActionTerminateClientVpnConnections: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        ConnectionId: z.string().exactOptional(),
        Username: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('TerminateClientVpnConnections'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateClientVpnConnections: t.procedure
    .input(
      z.object({
        Action: z.literal('TerminateClientVpnConnections'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
