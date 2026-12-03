import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouteRouter = t.router({
  getActionCreateTransitGatewayRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string(),
        TransitGatewayRouteTableId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        Blackhole: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayRoute: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
