import { os } from '@orpc/server'
import { DescribeProductViewInputSchema, DescribeProductViewOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribeProductView = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
    description: 'Gets information about the specified product.',
    successDescription: 'Success',
  })
  .input(DescribeProductViewInputSchema)
  .output(DescribeProductViewOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
