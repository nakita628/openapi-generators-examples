import { os } from '@orpc/server'
import {
  UpdateProvisionedProductPropertiesInputSchema,
  UpdateProvisionedProductPropertiesOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    description: 'Requests updates to the properties of the specified provisioned product.',
    successDescription: 'Success',
  })
  .input(UpdateProvisionedProductPropertiesInputSchema)
  .output(UpdateProvisionedProductPropertiesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
