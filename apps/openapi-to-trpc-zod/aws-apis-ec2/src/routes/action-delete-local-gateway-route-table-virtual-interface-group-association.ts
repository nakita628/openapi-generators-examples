import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      z.object({
        LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
