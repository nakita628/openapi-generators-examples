import { os } from '@orpc/server'
import {
  ListProvisionedProductPlansInputSchema,
  ListProvisionedProductPlansOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    description:
      'Lists the plans for the specified provisioned product or all plans to which the user has access.',
    successDescription: 'Success',
  })
  .input(ListProvisionedProductPlansInputSchema)
  .output(ListProvisionedProductPlansOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
