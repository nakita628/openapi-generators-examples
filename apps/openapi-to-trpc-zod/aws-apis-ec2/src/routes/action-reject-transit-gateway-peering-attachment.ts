import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRejectTransitGatewayPeeringAttachmentRouter = t.router({
  getActionRejectTransitGatewayPeeringAttachment: t.procedure
    .input(
      z.object({
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RejectTransitGatewayPeeringAttachment'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayPeeringAttachment: t.procedure
    .input(
      z.object({
        Action: z.literal('RejectTransitGatewayPeeringAttachment'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
