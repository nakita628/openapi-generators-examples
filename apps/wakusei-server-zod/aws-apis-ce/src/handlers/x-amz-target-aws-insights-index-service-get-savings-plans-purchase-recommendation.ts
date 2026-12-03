import { os } from '@orpc/server'
import {
  GetSavingsPlansPurchaseRecommendationRequestSchema,
  GetSavingsPlansPurchaseRecommendationResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    description:
      'Retrieves the Savings Plans recommendations for your account. First use <code>StartSavingsPlansPurchaseRecommendationGeneration</code> to generate a new set of recommendations, and then use <code>GetSavingsPlansPurchaseRecommendation</code> to retrieve them.',
    successDescription: 'Success',
  })
  .input(GetSavingsPlansPurchaseRecommendationRequestSchema)
  .output(GetSavingsPlansPurchaseRecommendationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
