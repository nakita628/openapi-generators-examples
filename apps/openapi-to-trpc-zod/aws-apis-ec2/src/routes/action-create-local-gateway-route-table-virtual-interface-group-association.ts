import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      z.object({
        LocalGatewayRouteTableId: z.string(),
        LocalGatewayVirtualInterfaceGroupId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
