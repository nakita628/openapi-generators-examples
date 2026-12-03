import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyLocalGatewayRouteRouter = t.router({
  getActionModifyLocalGatewayRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        LocalGatewayRouteTableId: z.string(),
        LocalGatewayVirtualInterfaceGroupId: z.string().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        Action: z.literal('ModifyLocalGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLocalGatewayRoute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
