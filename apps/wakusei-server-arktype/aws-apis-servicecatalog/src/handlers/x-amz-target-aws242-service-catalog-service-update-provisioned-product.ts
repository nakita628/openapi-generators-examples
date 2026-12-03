import { os } from '@orpc/server'
import {
  UpdateProvisionedProductInputSchema,
  UpdateProvisionedProductOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
    description:
      '<p>Requests updates to the configuration of the specified provisioned product.</p> <p>If there are tags associated with the object, they cannot be updated or added. Depending on the specific updates requested, this operation can update with no interruption, with some interruption, or replace the provisioned product entirely.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateProvisionedProductInputSchema)
  .output(UpdateProvisionedProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
