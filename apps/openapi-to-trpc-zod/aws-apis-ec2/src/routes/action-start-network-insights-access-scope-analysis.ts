import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionStartNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionStartNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      z.object({
        NetworkInsightsAccessScopeId: z.string(),
        DryRun: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string(),
        Action: z.literal('StartNetworkInsightsAccessScopeAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      z.object({
        Action: z.literal('StartNetworkInsightsAccessScopeAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
