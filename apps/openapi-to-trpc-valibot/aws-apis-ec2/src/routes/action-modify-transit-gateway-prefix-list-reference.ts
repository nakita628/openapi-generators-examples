import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyTransitGatewayPrefixListReferenceRouter = t.router({
  getActionModifyTransitGatewayPrefixListReference: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        PrefixListId: v.string(),
        TransitGatewayAttachmentId: v.optional(v.string()),
        Blackhole: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyTransitGatewayPrefixListReference'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTransitGatewayPrefixListReference: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyTransitGatewayPrefixListReference'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
