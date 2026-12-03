import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAnalysis: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NetworkInsightsAnalysisId: z.string(),
        Action: z.literal('DeleteNetworkInsightsAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAnalysis: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteNetworkInsightsAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
