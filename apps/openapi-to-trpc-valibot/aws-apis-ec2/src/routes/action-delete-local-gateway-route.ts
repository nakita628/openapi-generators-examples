import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteRouter = t.router({
  getActionDeleteLocalGatewayRoute: t.procedure
    .input(
      v.object({
        DestinationCidrBlock: v.optional(v.string()),
        LocalGatewayRouteTableId: v.string(),
        DryRun: v.optional(v.boolean()),
        DestinationPrefixListId: v.optional(v.string()),
        Action: v.literal('DeleteLocalGatewayRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRoute: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteLocalGatewayRoute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
