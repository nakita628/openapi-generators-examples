import { os } from '@orpc/server'
import { GetCostCategoriesRequestSchema, GetCostCategoriesResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetCostCategories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
    description:
      '<p>Retrieves an array of Cost Category names and values incurred cost.</p> <note> <p>If some Cost Category names and values are not associated with any cost, they will not be returned by this API.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetCostCategoriesRequestSchema)
  .output(GetCostCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
