import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
