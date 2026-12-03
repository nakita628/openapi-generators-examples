import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAcceptTransitGatewayVpcAttachmentRouter = t.router({
  getActionAcceptTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AcceptTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('AcceptTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
