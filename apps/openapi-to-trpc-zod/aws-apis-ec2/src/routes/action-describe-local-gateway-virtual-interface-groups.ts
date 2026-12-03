import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, LocalGatewayVirtualInterfaceGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayVirtualInterfaceGroupsRouter = t.router({
  getActionDescribeLocalGatewayVirtualInterfaceGroups: t.procedure
    .input(
      z.object({
        LocalGatewayVirtualInterfaceGroupId: z
          .array(z.intersection(LocalGatewayVirtualInterfaceGroupIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeLocalGatewayVirtualInterfaceGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLocalGatewayVirtualInterfaceGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeLocalGatewayVirtualInterfaceGroups'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
