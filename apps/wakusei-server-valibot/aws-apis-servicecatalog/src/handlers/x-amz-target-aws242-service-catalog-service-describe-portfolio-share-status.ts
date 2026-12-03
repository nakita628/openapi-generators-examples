import { os } from '@orpc/server'
import {
  DescribePortfolioShareStatusInputSchema,
  DescribePortfolioShareStatusOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    description:
      'Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin.',
    successDescription: 'Success',
  })
  .input(DescribePortfolioShareStatusInputSchema)
  .output(DescribePortfolioShareStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
