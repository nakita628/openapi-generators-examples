import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAcceptTransitGatewayPeeringAttachmentRouter = t.router({
  getActionAcceptTransitGatewayPeeringAttachment: t.procedure
    .input(
      v.object({
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AcceptTransitGatewayPeeringAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptTransitGatewayPeeringAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('AcceptTransitGatewayPeeringAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
