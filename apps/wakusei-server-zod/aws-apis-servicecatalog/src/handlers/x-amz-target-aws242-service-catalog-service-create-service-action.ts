import { os } from '@orpc/server'
import { CreateServiceActionInputSchema, CreateServiceActionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
    description: 'Creates a self-service action.',
    successDescription: 'Success',
  })
  .input(CreateServiceActionInputSchema)
  .output(CreateServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
