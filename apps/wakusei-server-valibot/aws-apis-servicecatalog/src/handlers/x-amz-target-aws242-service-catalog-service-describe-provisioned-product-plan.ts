import { os } from '@orpc/server'
import {
  DescribeProvisionedProductPlanInputSchema,
  DescribeProvisionedProductPlanOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    description: 'Gets information about the resource changes for the specified plan.',
    successDescription: 'Success',
  })
  .input(DescribeProvisionedProductPlanInputSchema)
  .output(DescribeProvisionedProductPlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
