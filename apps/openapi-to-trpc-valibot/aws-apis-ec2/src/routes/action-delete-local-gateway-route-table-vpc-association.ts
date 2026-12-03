import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVpcAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      v.object({
        LocalGatewayRouteTableVpcAssociationId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
