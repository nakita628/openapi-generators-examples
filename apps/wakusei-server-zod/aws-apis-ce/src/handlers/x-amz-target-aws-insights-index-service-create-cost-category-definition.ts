import { os } from '@orpc/server'
import {
  CreateCostCategoryDefinitionRequestSchema,
  CreateCostCategoryDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
    description: 'Creates a new Cost Category with the requested name and rules.',
    successDescription: 'Success',
  })
  .input(CreateCostCategoryDefinitionRequestSchema)
  .output(CreateCostCategoryDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
