import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableVpcAssociationRouter = t.router({
  getActionCreateLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      v.object({
        LocalGatewayRouteTableId: v.string(),
        VpcId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateLocalGatewayRouteTableVpcAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateLocalGatewayRouteTableVpcAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
