import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteTableAnnouncementRouter = t.router({
  getActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableAnnouncementId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayRouteTableAnnouncement'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayRouteTableAnnouncement'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
