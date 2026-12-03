import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceArnSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionStartNetworkInsightsAnalysisRouter = t.router({
  getActionStartNetworkInsightsAnalysis: t.procedure
    .input(
      z.object({
        NetworkInsightsPathId: z.string(),
        AdditionalAccount: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        FilterInArn: z.array(z.intersection(ResourceArnSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string(),
        Action: z.literal('StartNetworkInsightsAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartNetworkInsightsAnalysis: t.procedure
    .input(
      z.object({
        Action: z.literal('StartNetworkInsightsAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
