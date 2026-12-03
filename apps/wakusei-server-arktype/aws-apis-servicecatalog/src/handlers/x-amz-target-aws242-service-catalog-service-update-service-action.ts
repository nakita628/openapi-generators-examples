import { os } from '@orpc/server'
import { UpdateServiceActionInputSchema, UpdateServiceActionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
    description: 'Updates a self-service action.',
    successDescription: 'Success',
  })
  .input(UpdateServiceActionInputSchema)
  .output(UpdateServiceActionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
