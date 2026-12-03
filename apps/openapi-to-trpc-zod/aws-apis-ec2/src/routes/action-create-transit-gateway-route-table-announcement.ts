import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouteTableAnnouncementRouter = t.router({
  getActionCreateTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        PeeringAttachmentId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayRouteTableAnnouncement'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayRouteTableAnnouncement: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayRouteTableAnnouncement'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
