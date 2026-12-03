import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(DataQualityRuleRecommendationRunFilterSchema).and(
        type('unknown').describe('The filter criteria.'),
      ),
    }),
  )
  .output(ListDataQualityRuleRecommendationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
