import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayPolicyTableRouter = t.router({
  getActionAssociateTransitGatewayPolicyTable: t.procedure
    .input(
      z.object({
        TransitGatewayPolicyTableId: z.string(),
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssociateTransitGatewayPolicyTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayPolicyTable: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateTransitGatewayPolicyTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
