import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionTerminateClientVpnConnectionsRouter = t.router({
  getActionTerminateClientVpnConnections: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        ConnectionId: v.optional(v.string()),
        Username: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('TerminateClientVpnConnections'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateClientVpnConnections: t.procedure
    .input(
      v.object({
        Action: v.literal('TerminateClientVpnConnections'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
