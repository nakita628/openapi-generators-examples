import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableRouter = t.router({
  getActionDeleteLocalGatewayRouteTable: t.procedure
    .input(
      v.object({
        LocalGatewayRouteTableId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteLocalGatewayRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTable: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteLocalGatewayRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
