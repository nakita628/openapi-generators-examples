import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DataQualityRuleRecommendationRunFilterSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRuleRecommendationRunsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DataQualityRuleRecommendationRunFilterSchema,
            v.pipe(v.any(), v.description('The filter criteria.')),
          ]),
        }),
      ),
    )
    .output(ListDataQualityRuleRecommendationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
