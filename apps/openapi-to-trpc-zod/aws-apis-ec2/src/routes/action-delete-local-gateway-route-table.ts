import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableRouter = t.router({
  getActionDeleteLocalGatewayRouteTable: t.procedure
    .input(
      z.object({
        LocalGatewayRouteTableId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTable: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteLocalGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
