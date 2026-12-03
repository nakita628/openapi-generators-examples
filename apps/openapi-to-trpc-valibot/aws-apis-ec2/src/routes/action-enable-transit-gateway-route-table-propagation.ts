import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableTransitGatewayRouteTablePropagationRouter = t.router({
  getActionEnableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        TransitGatewayRouteTableAnnouncementId: v.optional(v.string()),
        Action: v.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      v.object({
        Action: v.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
