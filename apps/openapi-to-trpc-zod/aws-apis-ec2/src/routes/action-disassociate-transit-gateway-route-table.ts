import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateTransitGatewayRouteTableRouter = t.router({
  getActionDisassociateTransitGatewayRouteTable: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateTransitGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTransitGatewayRouteTable: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateTransitGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
