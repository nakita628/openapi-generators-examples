import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPolicyTableRouter = t.router({
  getActionDeleteTransitGatewayPolicyTable: t.procedure
    .input(
      z.object({
        TransitGatewayPolicyTableId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayPolicyTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPolicyTable: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayPolicyTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
