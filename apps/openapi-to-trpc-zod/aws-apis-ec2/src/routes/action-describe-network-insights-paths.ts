import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsPathIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsPathsRouter = t.router({
  getActionDescribeNetworkInsightsPaths: t.procedure
    .input(
      z.object({
        NetworkInsightsPathId: z
          .array(z.intersection(NetworkInsightsPathIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNetworkInsightsPaths'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsPaths: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNetworkInsightsPaths'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
