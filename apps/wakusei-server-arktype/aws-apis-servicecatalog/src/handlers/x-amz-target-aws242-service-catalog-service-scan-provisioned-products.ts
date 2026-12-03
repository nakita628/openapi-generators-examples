import { os } from '@orpc/server'
import {
  ScanProvisionedProductsInputSchema,
  ScanProvisionedProductsOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
    description:
      '<p>Lists the provisioned products that are available (not terminated).</p> <p>To use additional filtering, see <a>SearchProvisionedProducts</a>.</p>',
    successDescription: 'Success',
  })
  .input(ScanProvisionedProductsInputSchema)
  .output(ScanProvisionedProductsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
