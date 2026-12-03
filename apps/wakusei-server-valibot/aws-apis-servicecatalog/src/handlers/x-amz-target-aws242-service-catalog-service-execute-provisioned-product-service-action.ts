import { os } from '@orpc/server'
import {
  ExecuteProvisionedProductServiceActionInputSchema,
  ExecuteProvisionedProductServiceActionOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    description: 'Executes a self-service action against a provisioned product.',
    successDescription: 'Success',
  })
  .input(ExecuteProvisionedProductServiceActionInputSchema)
  .output(ExecuteProvisionedProductServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
