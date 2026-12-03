import { os } from '@orpc/server'
import {
  GetEffectiveRecommendationPreferencesRequestSchema,
  GetEffectiveRecommendationPreferencesResponseSchema,
} from '../components'

export const postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    description:
      '<p>Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>When you create a recommendation preference, you can set its status to <code>Active</code> or <code>Inactive</code>. Use this action to view the recommendation preferences that are in effect, or <code>Active</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetEffectiveRecommendationPreferencesRequestSchema)
  .output(GetEffectiveRecommendationPreferencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
