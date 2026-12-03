import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouteTableRouter = t.router({
  getActionDeleteTransitGatewayRouteTable: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayRouteTable: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
