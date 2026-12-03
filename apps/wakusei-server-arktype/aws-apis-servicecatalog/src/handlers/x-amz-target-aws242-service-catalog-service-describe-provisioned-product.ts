import { os } from '@orpc/server'
import {
  DescribeProvisionedProductInputSchema,
  DescribeProvisionedProductOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    description: 'Gets information about the specified provisioned product.',
    successDescription: 'Success',
  })
  .input(DescribeProvisionedProductInputSchema)
  .output(DescribeProvisionedProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
