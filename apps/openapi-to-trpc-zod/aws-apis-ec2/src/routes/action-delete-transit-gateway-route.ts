import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteRouter = t.router({
  getActionDeleteTransitGatewayRoute: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        DestinationCidrBlock: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRoute: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
