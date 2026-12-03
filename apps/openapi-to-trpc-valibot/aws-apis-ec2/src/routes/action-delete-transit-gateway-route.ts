import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteRouter = t.router({
  getActionDeleteTransitGatewayRoute: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        DestinationCidrBlock: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRoute: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
