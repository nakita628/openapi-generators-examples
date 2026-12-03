import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPrefixListReferenceRouter = t.router({
  getActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        PrefixListId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayPrefixListReference'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayPrefixListReference'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
