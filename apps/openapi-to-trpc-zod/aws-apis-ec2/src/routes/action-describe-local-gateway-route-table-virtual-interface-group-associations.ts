import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRouter = t.router(
  {
    getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.procedure
      .input(
        z.object({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: z
            .array(
              z.intersection(
                LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
                z.any(),
              ),
            )
            .exactOptional(),
          Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
          MaxResults: z.int().min(5).max(1000).exactOptional(),
          NextToken: z.string().exactOptional(),
          DryRun: z.boolean().exactOptional(),
          Action: z.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
          Version: z.literal('2016-11-15'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
    postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          Action: z.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
          Version: z.literal('2016-11-15'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
