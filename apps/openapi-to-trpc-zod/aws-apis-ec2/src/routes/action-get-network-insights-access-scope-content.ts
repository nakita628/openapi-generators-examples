import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeContentRouter = t.router({
  getActionGetNetworkInsightsAccessScopeContent: t.procedure
    .input(
      z.object({
        NetworkInsightsAccessScopeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetNetworkInsightsAccessScopeContent'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeContent: t.procedure
    .input(
      z.object({
        Action: z.literal('GetNetworkInsightsAccessScopeContent'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
