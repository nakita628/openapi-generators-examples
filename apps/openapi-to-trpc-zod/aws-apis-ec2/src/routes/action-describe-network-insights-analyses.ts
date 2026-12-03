import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsAnalysisIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsAnalysesRouter = t.router({
  getActionDescribeNetworkInsightsAnalyses: t.procedure
    .input(
      z.object({
        NetworkInsightsAnalysisId: z
          .array(z.intersection(NetworkInsightsAnalysisIdSchema, z.any()))
          .exactOptional(),
        NetworkInsightsPathId: z.string().exactOptional(),
        AnalysisStartTime: z.iso.datetime({ offset: true }).exactOptional(),
        AnalysisEndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNetworkInsightsAnalyses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsAnalyses: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNetworkInsightsAnalyses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
