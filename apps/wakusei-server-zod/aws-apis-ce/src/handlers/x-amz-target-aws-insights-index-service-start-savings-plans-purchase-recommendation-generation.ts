import { os } from '@orpc/server'
import {
  StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
      description:
        '<p>Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family.</p> <note> <p> <code>StartSavingsPlansPurchaseRecommendationGeneration</code> has no request syntax because no input parameters are needed to support this operation.</p> </note>',
      successDescription: 'Success',
    })
    .input(StartSavingsPlansPurchaseRecommendationGenerationRequestSchema)
    .output(StartSavingsPlansPurchaseRecommendationGenerationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
