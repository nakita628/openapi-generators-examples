import { os } from '@orpc/server'
import {
  DeleteRecommendationPreferencesRequestSchema,
  DeleteRecommendationPreferencesResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    description:
      '<p>Deletes a recommendation preference, such as enhanced infrastructure metrics.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteRecommendationPreferencesRequestSchema)
  .output(DeleteRecommendationPreferencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
