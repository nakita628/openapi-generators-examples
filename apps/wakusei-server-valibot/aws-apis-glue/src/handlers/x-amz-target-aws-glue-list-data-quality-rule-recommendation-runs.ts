import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DataQualityRuleRecommendationRunFilterSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueListDataQualityRuleRecommendationRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
    description: 'Lists the recommendation runs meeting the filter criteria.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          DataQualityRuleRecommendationRunFilterSchema,
          v.pipe(v.any(), v.description('The filter criteria.')),
        ]),
      ),
    }),
  )
  .output(ListDataQualityRuleRecommendationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
