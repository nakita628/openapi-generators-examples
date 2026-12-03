import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyTransitGatewayPrefixListReferenceRouter = t.router({
  getActionModifyTransitGatewayPrefixListReference: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        PrefixListId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        Blackhole: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyTransitGatewayPrefixListReference'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTransitGatewayPrefixListReference: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyTransitGatewayPrefixListReference'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
