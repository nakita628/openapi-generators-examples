import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      v.object({
        NetworkInsightsAccessScopeAnalysisId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
