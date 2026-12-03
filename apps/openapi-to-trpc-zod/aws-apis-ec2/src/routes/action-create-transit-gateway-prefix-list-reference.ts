import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateTransitGatewayPrefixListReferenceRouter = t.router({
  getActionCreateTransitGatewayPrefixListReference: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        PrefixListId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        Blackhole: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayPrefixListReference'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayPrefixListReference: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayPrefixListReference'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
