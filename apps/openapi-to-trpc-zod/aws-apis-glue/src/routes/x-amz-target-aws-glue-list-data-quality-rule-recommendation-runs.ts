import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataQualityRuleRecommendationRunFilterSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRuleRecommendationRunsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityRuleRecommendationRunFilterSchema,
            z.any().meta({ description: 'The filter criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityRuleRecommendationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
