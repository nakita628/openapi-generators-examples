import { os } from '@orpc/server'
import { DeleteProductInputSchema, DeleteProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeleteProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
    description:
      '<p>Deletes the specified product.</p> <p>You cannot delete a product if it was shared with you or is associated with a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(DeleteProductInputSchema)
  .output(DeleteProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
