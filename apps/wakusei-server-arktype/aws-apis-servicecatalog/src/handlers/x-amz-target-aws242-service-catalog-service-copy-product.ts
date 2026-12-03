import { os } from '@orpc/server'
import { CopyProductInputSchema, CopyProductOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCopyProduct = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
    description:
      '<p>Copies the specified source product to the specified target product or a new product.</p> <p>You can copy a product to the same account or another account. You can copy a product to the same Region or another Region. If you copy a product to another account, you must first share the product in a portfolio using <a>CreatePortfolioShare</a>.</p> <p>This operation is performed asynchronously. To track the progress of the operation, use <a>DescribeCopyProductStatus</a>.</p>',
    successDescription: 'Success',
  })
  .input(CopyProductInputSchema)
  .output(CopyProductOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
