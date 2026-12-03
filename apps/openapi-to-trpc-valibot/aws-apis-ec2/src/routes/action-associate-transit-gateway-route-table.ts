import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayRouteTableRouter = t.router({
  getActionAssociateTransitGatewayRouteTable: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateTransitGatewayRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayRouteTable: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateTransitGatewayRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
