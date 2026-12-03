import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteRouter = t.router({
  getActionCreateLocalGatewayRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        LocalGatewayRouteTableId: z.string(),
        LocalGatewayVirtualInterfaceGroupId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        Action: z.literal('CreateLocalGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRoute: t.procedure
    .input(
      z.object({ Action: z.literal('CreateLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
