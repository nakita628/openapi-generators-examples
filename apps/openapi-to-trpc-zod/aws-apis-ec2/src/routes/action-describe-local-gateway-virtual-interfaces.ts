import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, LocalGatewayVirtualInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayVirtualInterfacesRouter = t.router({
  getActionDescribeLocalGatewayVirtualInterfaces: t.procedure
    .input(
      z.object({
        LocalGatewayVirtualInterfaceId: z
          .array(z.intersection(LocalGatewayVirtualInterfaceIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeLocalGatewayVirtualInterfaces'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayVirtualInterfaces: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeLocalGatewayVirtualInterfaces'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
