import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsAccessScopeAnalysisIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsAccessScopeAnalysesRouter = t.router({
  getActionDescribeNetworkInsightsAccessScopeAnalyses: t.procedure
    .input(
      z.object({
        NetworkInsightsAccessScopeAnalysisId: z
          .array(z.intersection(NetworkInsightsAccessScopeAnalysisIdSchema, z.any()))
          .exactOptional(),
        NetworkInsightsAccessScopeId: z.string().exactOptional(),
        AnalysisStartTimeBegin: z.iso.datetime({ offset: true }).exactOptional(),
        AnalysisStartTimeEnd: z.iso.datetime({ offset: true }).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNetworkInsightsAccessScopeAnalyses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsAccessScopeAnalyses: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeNetworkInsightsAccessScopeAnalyses'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
