import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayVpcAttachmentRouter = t.router({
  getActionDeleteTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayVpcAttachment: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayVpcAttachment'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
