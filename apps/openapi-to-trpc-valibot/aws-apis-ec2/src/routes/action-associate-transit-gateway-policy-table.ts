import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayPolicyTableRouter = t.router({
  getActionAssociateTransitGatewayPolicyTable: t.procedure
    .input(
      v.object({
        TransitGatewayPolicyTableId: v.string(),
        TransitGatewayAttachmentId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateTransitGatewayPolicyTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayPolicyTable: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateTransitGatewayPolicyTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
