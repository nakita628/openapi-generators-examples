import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteRouter = t.router({
  getActionDeleteLocalGatewayRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        LocalGatewayRouteTableId: z.string(),
        DryRun: z.boolean().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRoute: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
