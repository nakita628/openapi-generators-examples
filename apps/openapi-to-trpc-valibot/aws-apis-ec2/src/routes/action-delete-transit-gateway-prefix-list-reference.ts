import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayPrefixListReferenceRouter = t.router({
  getActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        PrefixListId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayPrefixListReference'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayPrefixListReference: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayPrefixListReference'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
