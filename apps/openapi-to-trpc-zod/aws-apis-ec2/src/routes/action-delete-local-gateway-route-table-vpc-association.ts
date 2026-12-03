import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVpcAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      z.object({
        LocalGatewayRouteTableVpcAssociationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVpcAssociation: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
