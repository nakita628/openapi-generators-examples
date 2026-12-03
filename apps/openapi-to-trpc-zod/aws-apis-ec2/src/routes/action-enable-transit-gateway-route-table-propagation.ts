import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableTransitGatewayRouteTablePropagationRouter = t.router({
  getActionEnableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        TransitGatewayRouteTableAnnouncementId: z.string().exactOptional(),
        Action: z.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableTransitGatewayRouteTablePropagation: t.procedure
    .input(
      z.object({
        Action: z.literal('EnableTransitGatewayRouteTablePropagation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
