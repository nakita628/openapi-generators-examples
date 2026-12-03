import { os } from '@orpc/server'
import {
  DeleteCostCategoryDefinitionRequestSchema,
  DeleteCostCategoryDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
    description:
      'Deletes a Cost Category. Expenses from this month going forward will no longer be categorized with this Cost Category.',
    successDescription: 'Success',
  })
  .input(DeleteCostCategoryDefinitionRequestSchema)
  .output(DeleteCostCategoryDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
