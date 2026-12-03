import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateRouteTableRouter = t.router({
  getActionAssociateRouteTable: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        RouteTableId: v.string(),
        SubnetId: v.optional(v.string()),
        GatewayId: v.optional(v.string()),
        Action: v.literal('AssociateRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateRouteTable: t.procedure
    .input(v.object({ Action: v.literal('AssociateRouteTable'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
