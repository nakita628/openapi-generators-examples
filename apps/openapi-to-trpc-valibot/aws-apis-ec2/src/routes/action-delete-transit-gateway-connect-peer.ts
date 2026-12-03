import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayConnectPeerRouter = t.router({
  getActionDeleteTransitGatewayConnectPeer: t.procedure
    .input(
      v.object({
        TransitGatewayConnectPeerId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayConnectPeer'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayConnectPeer: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayConnectPeer'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
