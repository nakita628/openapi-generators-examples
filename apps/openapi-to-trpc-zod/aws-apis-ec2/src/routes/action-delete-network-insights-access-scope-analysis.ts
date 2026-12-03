import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      z.object({
        NetworkInsightsAccessScopeAnalysisId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
