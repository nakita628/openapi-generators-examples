import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRejectTransitGatewayPeeringAttachmentRouter = t.router({
  getActionRejectTransitGatewayPeeringAttachment: t.procedure
    .input(
      v.object({
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RejectTransitGatewayPeeringAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayPeeringAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('RejectTransitGatewayPeeringAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
