import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateTransitGatewayPolicyTableRouter = t.router({
  getActionDisassociateTransitGatewayPolicyTable: t.procedure
    .input(
      z.object({
        TransitGatewayPolicyTableId: z.string(),
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateTransitGatewayPolicyTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTransitGatewayPolicyTable: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateTransitGatewayPolicyTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
