import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionStartNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionStartNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      v.object({
        NetworkInsightsAccessScopeId: v.string(),
        DryRun: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.string(),
        Action: v.literal('StartNetworkInsightsAccessScopeAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      v.object({
        Action: v.literal('StartNetworkInsightsAccessScopeAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
