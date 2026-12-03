import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, LocalGatewayRouteTableVpcAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayRouteTableVpcAssociationsRouter = t.router({
  getActionDescribeLocalGatewayRouteTableVpcAssociations: t.procedure
    .input(
      z.object({
        LocalGatewayRouteTableVpcAssociationId: z
          .array(z.intersection(LocalGatewayRouteTableVpcAssociationIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeLocalGatewayRouteTableVpcAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayRouteTableVpcAssociations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeLocalGatewayRouteTableVpcAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
