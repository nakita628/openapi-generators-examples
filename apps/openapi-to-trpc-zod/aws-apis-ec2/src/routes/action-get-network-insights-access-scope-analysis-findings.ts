import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeAnalysisFindingsRouter = t.router({
  getActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      z.object({
        NetworkInsightsAccessScopeAnalysisId: z.string(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      z.object({
        Action: z.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
