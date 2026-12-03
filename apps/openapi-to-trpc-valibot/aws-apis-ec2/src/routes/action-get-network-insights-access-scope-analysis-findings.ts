import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeAnalysisFindingsRouter = t.router({
  getActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      v.object({
        NetworkInsightsAccessScopeAnalysisId: v.string(),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      v.object({
        Action: v.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
