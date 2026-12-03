import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayConnectPeerRouter = t.router({
  getActionDeleteTransitGatewayConnectPeer: t.procedure
    .input(
      z.object({
        TransitGatewayConnectPeerId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayConnectPeer'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayConnectPeer: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayConnectPeer'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
