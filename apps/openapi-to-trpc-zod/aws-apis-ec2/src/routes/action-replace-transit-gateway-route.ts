import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReplaceTransitGatewayRouteRouter = t.router({
  getActionReplaceTransitGatewayRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string(),
        TransitGatewayRouteTableId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        Blackhole: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ReplaceTransitGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceTransitGatewayRoute: t.procedure
    .input(
      z.object({
        Action: z.literal('ReplaceTransitGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
