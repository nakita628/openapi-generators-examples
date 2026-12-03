import { os } from '@orpc/server'
import {
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
      description:
        'Retrieves a list of your historical recommendation generations within the past 30 days.',
      successDescription: 'Success',
    })
    .input(ListSavingsPlansPurchaseRecommendationGenerationRequestSchema)
    .output(ListSavingsPlansPurchaseRecommendationGenerationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
