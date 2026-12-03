import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceArnSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionStartNetworkInsightsAnalysisRouter = t.router({
  getActionStartNetworkInsightsAnalysis: t.procedure
    .input(
      v.object({
        NetworkInsightsPathId: v.string(),
        AdditionalAccount: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        FilterInArn: v.optional(v.array(v.intersect([ResourceArnSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.string(),
        Action: v.literal('StartNetworkInsightsAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartNetworkInsightsAnalysis: t.procedure
    .input(
      v.object({
        Action: v.literal('StartNetworkInsightsAnalysis'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
