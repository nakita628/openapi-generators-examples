import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReplaceTransitGatewayRouteRouter = t.router({
  getActionReplaceTransitGatewayRoute: t.procedure
    .input(
      v.object({
        DestinationCidrBlock: v.string(),
        TransitGatewayRouteTableId: v.string(),
        TransitGatewayAttachmentId: v.optional(v.string()),
        Blackhole: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ReplaceTransitGatewayRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceTransitGatewayRoute: t.procedure
    .input(
      v.object({
        Action: v.literal('ReplaceTransitGatewayRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
