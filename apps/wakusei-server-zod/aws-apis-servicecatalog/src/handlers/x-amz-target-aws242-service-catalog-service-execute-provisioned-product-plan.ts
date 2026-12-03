import { os } from '@orpc/server'
import {
  ExecuteProvisionedProductPlanInputSchema,
  ExecuteProvisionedProductPlanOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    description:
      'Provisions or modifies a product based on the resource changes for the specified plan.',
    successDescription: 'Success',
  })
  .input(ExecuteProvisionedProductPlanInputSchema)
  .output(ExecuteProvisionedProductPlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
