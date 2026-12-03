import { os } from '@orpc/server'
import {
  TerminateProvisionedProductInputSchema,
  TerminateProvisionedProductOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    description:
      '<p>Terminates the specified provisioned product.</p> <p>This operation does not delete any records associated with the provisioned product.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>',
    successDescription: 'Success',
  })
  .input(TerminateProvisionedProductInputSchema)
  .output(TerminateProvisionedProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
