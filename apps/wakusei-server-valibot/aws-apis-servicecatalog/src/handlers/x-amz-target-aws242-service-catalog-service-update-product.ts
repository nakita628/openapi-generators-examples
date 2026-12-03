import { os } from '@orpc/server'
import { UpdateProductInputSchema, UpdateProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
    description: 'Updates the specified product.',
    successDescription: 'Success',
  })
  .input(UpdateProductInputSchema)
  .output(UpdateProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
