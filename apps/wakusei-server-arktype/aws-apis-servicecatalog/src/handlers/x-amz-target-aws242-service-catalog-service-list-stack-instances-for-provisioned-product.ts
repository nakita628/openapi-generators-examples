import { os } from '@orpc/server'
import {
  ListStackInstancesForProvisionedProductInputSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    description:
      'Returns summary information about stack instances that are associated with the specified <code>CFN_STACKSET</code> type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. ',
    successDescription: 'Success',
  })
  .input(ListStackInstancesForProvisionedProductInputSchema)
  .output(ListStackInstancesForProvisionedProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
