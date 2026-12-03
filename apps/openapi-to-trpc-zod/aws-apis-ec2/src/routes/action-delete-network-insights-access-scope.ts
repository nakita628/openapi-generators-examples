import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAccessScopeRouter = t.router({
  getActionDeleteNetworkInsightsAccessScope: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NetworkInsightsAccessScopeId: z.string(),
        Action: z.literal('DeleteNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAccessScope: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
