import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteRouter = t.router({
  getActionCreateLocalGatewayRoute: t.procedure
    .input(
      v.object({
        DestinationCidrBlock: v.optional(v.string()),
        LocalGatewayRouteTableId: v.string(),
        LocalGatewayVirtualInterfaceGroupId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        NetworkInterfaceId: v.optional(v.string()),
        DestinationPrefixListId: v.optional(v.string()),
        Action: v.literal('CreateLocalGatewayRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRoute: t.procedure
    .input(
      v.object({ Action: v.literal('CreateLocalGatewayRoute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
