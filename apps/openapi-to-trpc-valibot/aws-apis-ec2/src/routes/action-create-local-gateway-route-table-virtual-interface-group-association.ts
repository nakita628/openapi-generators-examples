import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      v.object({
        LocalGatewayRouteTableId: v.string(),
        LocalGatewayVirtualInterfaceGroupId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
