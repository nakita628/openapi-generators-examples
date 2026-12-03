import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      v.object({
        LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
