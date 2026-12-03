import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeContentRouter = t.router({
  getActionGetNetworkInsightsAccessScopeContent: t.procedure
    .input(
      v.object({
        NetworkInsightsAccessScopeId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetNetworkInsightsAccessScopeContent'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeContent: t.procedure
    .input(
      v.object({
        Action: v.literal('GetNetworkInsightsAccessScopeContent'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
