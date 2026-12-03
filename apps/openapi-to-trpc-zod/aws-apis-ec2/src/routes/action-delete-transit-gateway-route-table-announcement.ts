import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteTableAnnouncementRouter = t.router({
  getActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableAnnouncementId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayRouteTableAnnouncement'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayRouteTableAnnouncement'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
