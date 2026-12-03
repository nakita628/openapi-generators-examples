import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableTransitGatewayRouteTablePropagationRouter = t.router({
  getActionDisableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        TransitGatewayRouteTableAnnouncementId: v.optional(v.string()),
        Action: v.literal('DisableTransitGatewayRouteTablePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      v.object({
        Action: v.literal('DisableTransitGatewayRouteTablePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
