import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRejectTransitGatewayVpcAttachmentRouter = t.router({
  getActionRejectTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RejectTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('RejectTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
