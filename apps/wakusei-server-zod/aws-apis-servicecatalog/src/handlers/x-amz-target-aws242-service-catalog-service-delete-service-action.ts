import { os } from '@orpc/server'
import { DeleteServiceActionInputSchema, DeleteServiceActionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
    description: 'Deletes a self-service action.',
    successDescription: 'Success',
  })
  .input(DeleteServiceActionInputSchema)
  .output(DeleteServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
