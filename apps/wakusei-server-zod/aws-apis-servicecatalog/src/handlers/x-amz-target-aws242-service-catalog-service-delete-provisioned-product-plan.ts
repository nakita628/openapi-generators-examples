import { os } from '@orpc/server'
import {
  DeleteProvisionedProductPlanInputSchema,
  DeleteProvisionedProductPlanOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    description: 'Deletes the specified plan.',
    successDescription: 'Success',
  })
  .input(DeleteProvisionedProductPlanInputSchema)
  .output(DeleteProvisionedProductPlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
