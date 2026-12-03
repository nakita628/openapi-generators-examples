import { os } from '@orpc/server'
import { CreateProductInputSchema, CreateProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCreateProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
    description:
      '<p>Creates a product.</p> <p>A delegated admin is authorized to invoke this command.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>',
    successDescription: 'Success',
  })
  .input(CreateProductInputSchema)
  .output(CreateProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
