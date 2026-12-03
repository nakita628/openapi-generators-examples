import { os } from '@orpc/server'
import {
  UpdateCostCategoryDefinitionRequestSchema,
  UpdateCostCategoryDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
    description:
      'Updates an existing Cost Category. Changes made to the Cost Category rules will be used to categorize the current month’s expenses and future expenses. This won’t change categorization for the previous months.',
    successDescription: 'Success',
  })
  .input(UpdateCostCategoryDefinitionRequestSchema)
  .output(UpdateCostCategoryDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
