import { os } from '@orpc/server'
import {
  PutRecommendationPreferencesRequestSchema,
  PutRecommendationPreferencesResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServicePutRecommendationPreferences = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
    description:
      '<p>Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(PutRecommendationPreferencesRequestSchema)
  .output(PutRecommendationPreferencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
