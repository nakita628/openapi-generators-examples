import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EgressOnlyInternetGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEgressOnlyInternetGatewaysRouter = t.router({
  getActionDescribeEgressOnlyInternetGateways: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        EgressOnlyInternetGatewayId: z
          .array(z.intersection(EgressOnlyInternetGatewayIdSchema, z.any()))
          .exactOptional(),
        MaxResults: z.int().min(5).max(255).exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeEgressOnlyInternetGateways'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEgressOnlyInternetGateways: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeEgressOnlyInternetGateways'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
