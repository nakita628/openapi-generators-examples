import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAnalysis: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        NetworkInsightsAnalysisId: v.string(),
        Action: v.literal('DeleteNetworkInsightsAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAnalysis: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteNetworkInsightsAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
